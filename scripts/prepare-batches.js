#!/usr/bin/env node
// Build lightweight per-repo "previews" for sub-agent categorization.
// For each public repo (private lists excluded), emit:
//   - identity: name, url, homepage, stars, forks, language, license, pushedAt, archived, topics, githubAbout
//   - readmePreview: first ~50 non-empty lines of the README, with badges,
//     img tags, and code fences stripped. Capped at ~3KB per repo.
//
// Output: data/batches/batch-{1..N}.json — each batch contains roughly equal
// numbers of repos so sub-agents can be spawned in parallel.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STARS = path.join(__dirname, '..', 'data', 'stars.json');
const READMES = path.join(__dirname, '..', 'data', 'readmes');
const OUT_DIR = path.join(__dirname, '..', 'data', 'batches');
const TAXONOMY = path.join(__dirname, 'taxonomy.config.json');

const BATCHES = parseInt(process.env.BATCHES || '6', 10);
const MAX_PREVIEW_LINES = 50;
const MAX_PREVIEW_CHARS = 3000;

function readmePreview(repoFullName) {
	const file = path.join(
		READMES,
		`${repoFullName.replace('/', '__')}.md`,
	);
	if (!fs.existsSync(file)) return '';
	let raw = fs.readFileSync(file, 'utf8');
	if (raw.startsWith('<!--') && raw.includes('no readme available')) return '';

	// Strip HTML img tags (often huge logos), markdown image lines, and
	// shields.io badge lines.
	raw = raw
		.replace(/<img[^>]*>/gi, '')
		.replace(/<picture[\s\S]*?<\/picture>/gi, '')
		.replace(/<a[^>]*>\s*<img[^>]*>\s*<\/a>/gi, '')
		.replace(/^!\[[^\]]*\]\([^)]+\)\s*$/gm, '') // image-only lines
		.replace(/^\[!\[[^\]]*\]\([^)]+\)\]\([^)]+\)\s*$/gm, '') // badge-with-link lines
		.replace(/^\s*<.*?>\s*$/gm, ''); // bare HTML lines

	// Drop fenced code blocks — they're noise for categorization.
	raw = raw.replace(/```[\s\S]*?```/g, '');

	const lines = raw
		.split('\n')
		.map((l) => l.trim())
		.filter((l) => l.length > 0);

	const picked = [];
	let chars = 0;
	for (const l of lines) {
		picked.push(l);
		chars += l.length + 1;
		if (picked.length >= MAX_PREVIEW_LINES) break;
		if (chars >= MAX_PREVIEW_CHARS) break;
	}
	return picked.join('\n');
}

function main() {
	const stars = JSON.parse(fs.readFileSync(STARS, 'utf8'));
	const cfg = JSON.parse(fs.readFileSync(TAXONOMY, 'utf8'));
	const privateNames = new Set(cfg.private || []);

	const seen = new Set();
	const repos = [];
	for (const list of stars.lists) {
		if (privateNames.has(list.name)) continue;
		for (const r of list.repositories) {
			if (seen.has(r.name)) continue;
			seen.add(r.name);
			repos.push({
				...r,
				originalLists: [list.name], // which user-list this came from
			});
		}
	}

	// If the same repo appears in multiple lists (it shouldn't if we dedupe by
	// name above, but make this explicit), aggregate originalLists.
	const byName = new Map();
	for (const r of repos) {
		if (!byName.has(r.name)) {
			byName.set(r.name, r);
		} else {
			byName.get(r.name).originalLists.push(...r.originalLists);
		}
	}
	const unique = [...byName.values()];

	console.log(`Preparing ${unique.length} unique public repos into ${BATCHES} batches…`);

	const previews = unique.map((r) => ({
		name: r.name,
		url: r.url,
		homepage: r.homepage,
		stars: r.stars,
		forks: r.forks,
		language: r.language,
		license: r.license,
		pushedAt: r.pushedAt,
		archived: r.archived,
		topics: r.topics || [],
		githubAbout: r.description || '',
		originalLists: r.originalLists,
		readmePreview: readmePreview(r.name),
	}));

	fs.rmSync(OUT_DIR, { recursive: true, force: true });
	fs.mkdirSync(OUT_DIR, { recursive: true });

	const perBatch = Math.ceil(previews.length / BATCHES);
	for (let i = 0; i < BATCHES; i++) {
		const start = i * perBatch;
		const slice = previews.slice(start, start + perBatch);
		if (slice.length === 0) continue;
		const batchFile = path.join(OUT_DIR, `batch-${i + 1}.json`);
		fs.writeFileSync(batchFile, JSON.stringify(slice, null, 2));
		console.log(`  batch-${i + 1}.json: ${slice.length} repos`);
	}

	const validIds = cfg.groups.flatMap((g) =>
		g.categories.map((c) => `${g.id}/${c.id}`),
	);
	fs.writeFileSync(
		path.join(OUT_DIR, 'category-ids.json'),
		JSON.stringify(validIds, null, 2),
	);
	console.log(`\nValid category ids: ${validIds.length}`);
	console.log(`Output: ${OUT_DIR}`);
}

main();
