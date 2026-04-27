#!/usr/bin/env node
// Bulk-fetch READMEs for every repo in data/stars.json into data/readmes/.
// Cached: skips repos whose cache file exists AND was written after the
// repo's pushedAt timestamp.
//
// Auth: same path as fetch-stars.js — GITHUB_TOKEN env, else `gh auth token`.

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STARS = path.join(__dirname, '..', 'data', 'stars.json');
const READMES = path.join(__dirname, '..', 'data', 'readmes');
const CONCURRENCY = 8;
const PROGRESS_EVERY = 25;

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
	console.error('No GitHub token found. Set GITHUB_TOKEN or run `gh auth login`.');
	process.exit(1);
}

const TOKEN = resolveToken();

function safeFilename(repoFullName) {
	// owner/repo -> owner__repo.md
	return `${repoFullName.replace('/', '__')}.md`;
}

function cacheValid(filePath, pushedAt) {
	if (!fs.existsSync(filePath)) return false;
	if (!pushedAt) return true; // no pushedAt info, treat as valid
	try {
		const st = fs.statSync(filePath);
		return st.mtimeMs >= new Date(pushedAt).getTime();
	} catch {
		return false;
	}
}

async function fetchReadme(repoFullName) {
	// REST endpoint returns: { content: base64, encoding: 'base64', name, ... }
	const res = await fetch(
		`https://api.github.com/repos/${repoFullName}/readme`,
		{
			headers: {
				Authorization: `bearer ${TOKEN}`,
				Accept: 'application/vnd.github+json',
				'X-GitHub-Api-Version': '2022-11-28',
				'User-Agent': 'awesome-ai-stars-fetcher',
			},
		},
	);
	if (res.status === 404) return { status: 404, body: '' };
	if (res.status === 451) return { status: 451, body: '' }; // legal hold
	if (res.status === 403) {
		const ratelimitRemaining = res.headers.get('x-ratelimit-remaining');
		const retryAfter = res.headers.get('retry-after');
		throw new Error(
			`Rate-limited (remaining=${ratelimitRemaining}, retry-after=${retryAfter}s) on ${repoFullName}`,
		);
	}
	if (!res.ok) {
		throw new Error(`HTTP ${res.status} on ${repoFullName}: ${await res.text()}`);
	}
	const json = await res.json();
	if (json.encoding !== 'base64') {
		throw new Error(`Unexpected encoding ${json.encoding} on ${repoFullName}`);
	}
	const decoded = Buffer.from(json.content, 'base64').toString('utf8');
	return { status: 200, body: decoded };
}

async function processRepo(repo, counters) {
	const file = path.join(READMES, safeFilename(repo.name));
	if (cacheValid(file, repo.pushedAt)) {
		counters.cached++;
		return;
	}
	try {
		const { status, body } = await fetchReadme(repo.name);
		if (status === 200) {
			fs.writeFileSync(file, body);
			counters.fetched++;
		} else {
			// Empty marker so we don't re-try every run.
			fs.writeFileSync(file, `<!-- no readme available (HTTP ${status}) -->\n`);
			counters.missing++;
		}
	} catch (err) {
		counters.errors++;
		counters.errorList.push({ repo: repo.name, message: err.message });
	}
}

async function runWithConcurrency(tasks, concurrency) {
	const results = [];
	let i = 0;
	const workers = Array.from({ length: concurrency }, async () => {
		while (i < tasks.length) {
			const idx = i++;
			results[idx] = await tasks[idx]();
		}
	});
	await Promise.all(workers);
	return results;
}

async function main() {
	if (!fs.existsSync(STARS)) {
		console.error(`Missing ${STARS}. Run \`npm run fetch\` first.`);
		process.exit(1);
	}
	fs.mkdirSync(READMES, { recursive: true });

	const data = JSON.parse(fs.readFileSync(STARS, 'utf8'));
	// Flatten repos, dedupe (a repo may appear in multiple lists).
	const seen = new Set();
	const repos = [];
	for (const list of data.lists) {
		for (const r of list.repositories) {
			if (seen.has(r.name)) continue;
			seen.add(r.name);
			repos.push(r);
		}
	}
	console.log(
		`Processing ${repos.length} unique repos (concurrency ${CONCURRENCY})…`,
	);

	const counters = { cached: 0, fetched: 0, missing: 0, errors: 0, errorList: [] };
	let completed = 0;

	const tasks = repos.map((repo) => async () => {
		await processRepo(repo, counters);
		completed++;
		if (completed % PROGRESS_EVERY === 0) {
			console.log(
				`  ${completed}/${repos.length} — cached=${counters.cached} fetched=${counters.fetched} missing=${counters.missing} errors=${counters.errors}`,
			);
		}
	});

	await runWithConcurrency(tasks, CONCURRENCY);

	console.log(`\nDone. ${completed}/${repos.length} repos.`);
	console.log(
		`  cached:   ${counters.cached}\n  fetched:  ${counters.fetched}\n  missing:  ${counters.missing}\n  errors:   ${counters.errors}`,
	);
	if (counters.errorList.length > 0) {
		console.log('\nErrors:');
		for (const e of counters.errorList.slice(0, 20)) {
			console.log(`  - ${e.repo}: ${e.message}`);
		}
		if (counters.errorList.length > 20) {
			console.log(`  … and ${counters.errorList.length - 20} more`);
		}
	}
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
