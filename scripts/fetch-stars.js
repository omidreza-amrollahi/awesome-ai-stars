#!/usr/bin/env node
// Fetch all GitHub starred lists for the authenticated user via GraphQL.
// Auth: GITHUB_TOKEN env, or falls back to `gh auth token` if `gh` is logged in.

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.join(__dirname, '..', 'data', 'stars.json');
const GRAPHQL = 'https://api.github.com/graphql';

function resolveToken() {
	if (process.env.GITHUB_TOKEN && process.env.GITHUB_TOKEN.trim() !== '') {
		return process.env.GITHUB_TOKEN.trim();
	}
	try {
		const tok = execSync('gh auth token', { encoding: 'utf8' }).trim();
		if (tok) return tok;
	} catch {
		// fall through
	}
	console.error(
		'No GitHub token found. Set GITHUB_TOKEN env or run `gh auth login`.',
	);
	process.exit(1);
}

const TOKEN = resolveToken();

async function gql(query, variables) {
	const res = await fetch(GRAPHQL, {
		method: 'POST',
		headers: {
			Authorization: `bearer ${TOKEN}`,
			'Content-Type': 'application/json',
			'User-Agent': 'awesome-ai-stars-fetcher',
		},
		body: JSON.stringify({ query, variables }),
	});
	if (!res.ok) {
		throw new Error(`GraphQL HTTP ${res.status}: ${await res.text()}`);
	}
	const json = await res.json();
	if (json.errors) {
		throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`);
	}
	return json.data;
}

// Keep the per-repo selection minimal — GitHub's GraphQL query-complexity
// budget rejects larger combinations of (lists × items × topics/license).
// The README only needs name, url, stars, language, description.
const REPO_FRAGMENT = `
  ... on Repository {
    nameWithOwner
    description
    url
    stargazerCount
    primaryLanguage { name }
  }
`;

const LISTS_QUERY = `
query Lists($first: Int!, $after: String, $itemsFirst: Int!) {
  viewer {
    lists(first: $first, after: $after) {
      pageInfo { hasNextPage endCursor }
      nodes {
        name
        description
        items(first: $itemsFirst) {
          pageInfo { hasNextPage endCursor }
          nodes { ${REPO_FRAGMENT} }
        }
      }
    }
  }
}`;

// To paginate items inside a single list, we re-query the lists page that
// contains it (GitHub has no `list(name:)` root) and read out that list's
// items page by name.
const MORE_ITEMS_QUERY = `
query MoreItems($listsFirst: Int!, $listsAfter: String, $itemsFirst: Int!, $itemsAfter: String!) {
  viewer {
    lists(first: $listsFirst, after: $listsAfter) {
      nodes {
        name
        items(first: $itemsFirst, after: $itemsAfter) {
          pageInfo { hasNextPage endCursor }
          nodes { ${REPO_FRAGMENT} }
        }
      }
    }
  }
}`;

function normalize(repo) {
	if (!repo || !repo.nameWithOwner) return null;
	return {
		name: repo.nameWithOwner,
		url: repo.url,
		description: repo.description || '',
		stars: repo.stargazerCount,
		language: repo.primaryLanguage?.name || null,
	};
}

const LISTS_PER_PAGE = 25;
const ITEMS_PER_PAGE = 25;

async function fetchAllListItems(listName, listCursorWhenFound, firstPage) {
	const items = firstPage.nodes.map(normalize).filter(Boolean);
	let cursor = firstPage.pageInfo.hasNextPage
		? firstPage.pageInfo.endCursor
		: null;

	while (cursor) {
		const data = await gql(MORE_ITEMS_QUERY, {
			listsFirst: LISTS_PER_PAGE,
			listsAfter: listCursorWhenFound,
			itemsFirst: ITEMS_PER_PAGE,
			itemsAfter: cursor,
		});
		const list = data.viewer.lists.nodes.find((l) => l.name === listName);
		if (!list) break;
		items.push(...list.items.nodes.map(normalize).filter(Boolean));
		cursor = list.items.pageInfo.hasNextPage
			? list.items.pageInfo.endCursor
			: null;
	}
	return items;
}

async function main() {
	console.log('Fetching starred lists from GitHub…');
	const lists = [];
	let listCursor = null;
	let prevListCursor = null;

	while (true) {
		const data = await gql(LISTS_QUERY, {
			first: LISTS_PER_PAGE,
			after: listCursor,
			itemsFirst: ITEMS_PER_PAGE,
		});
		const page = data.viewer.lists;
		for (const l of page.nodes) {
			process.stdout.write(`  - ${l.name}: `);
			const items = await fetchAllListItems(
				l.name,
				prevListCursor,
				l.items,
			);
			console.log(`${items.length} repos`);
			lists.push({
				name: l.name,
				description: l.description || '',
				count: items.length,
				repositories: items,
			});
		}
		if (!page.pageInfo.hasNextPage) break;
		prevListCursor = listCursor;
		listCursor = page.pageInfo.endCursor;
	}

	const total = lists.reduce((s, l) => s + l.count, 0);
	const payload = {
		fetchedAt: new Date().toISOString(),
		listCount: lists.length,
		repoCount: total,
		lists,
	};

	fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
	fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2));
	console.log(
		`\nWrote ${lists.length} lists / ${total} repos to ${path.relative(process.cwd(), OUT_FILE)}`,
	);
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
