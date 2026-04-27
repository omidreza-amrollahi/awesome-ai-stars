#!/usr/bin/env node
// Turn data/stars.json + scripts/lists.config.json into a README.md
// in the style of awesome-llm-apps: ToC + grouped sections + per-list
// markdown tables sorted by stars desc.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const STARS = path.join(ROOT, 'data', 'stars.json');
const CONFIG = path.join(__dirname, 'lists.config.json');
const README = path.join(ROOT, 'README.md');

const stars = JSON.parse(fs.readFileSync(STARS, 'utf8'));
const cfg = JSON.parse(fs.readFileSync(CONFIG, 'utf8'));

const privateNames = new Set(cfg.private || []);
const listsByName = new Map(stars.lists.map((l) => [l.name, l]));

function fmtStars(n) {
	if (n >= 10000) return `${(n / 1000).toFixed(1)}k`.replace('.0k', 'k');
	if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
	return String(n);
}

function escMd(s) {
	if (!s) return '';
	return String(s).replace(/\|/g, '\\|').replace(/\n+/g, ' ').trim();
}

function slugify(s) {
	return s
		.toLowerCase()
		.replace(/[^a-z0-9\s-]/g, '')
		.trim()
		.replace(/\s+/g, '-');
}

function renderListTable(list) {
	const sorted = [...list.repositories].sort((a, b) => b.stars - a.stars);
	const lines = [
		`| Repo | ⭐ Stars | Language | Description |`,
		`|------|--------:|----------|-------------|`,
	];
	for (const r of sorted) {
		const desc = escMd(r.description) || '_no description_';
		const lang = r.language || '—';
		lines.push(
			`| [${r.name}](${r.url}) | ${fmtStars(r.stars)} | ${lang} | ${desc} |`,
		);
	}
	return lines.join('\n');
}

// Build groups, then a residual "Other" group for any non-private lists not
// explicitly grouped, so nothing public is dropped silently.
const explicitlyGrouped = new Set();
for (const g of cfg.groupOrder) {
	for (const n of g.lists) explicitlyGrouped.add(n);
}
const ungroupedPublic = stars.lists
	.filter(
		(l) =>
			!privateNames.has(l.name) &&
			!explicitlyGrouped.has(l.name) &&
			l.repositories.length > 0,
	)
	.map((l) => l.name);

const groups = [
	...cfg.groupOrder
		.map((g) => {
			const lists = g.lists
				.filter((n) => !privateNames.has(n))
				.map((n) => listsByName.get(n))
				.filter((l) => l && l.repositories.length > 0);
			return { ...g, lists };
		})
		.filter((g) => g.lists.length > 0),
];

if (ungroupedPublic.length > 0) {
	groups.push({
		heading: '✨ Other',
		emoji: '✨',
		lists: ungroupedPublic.map((n) => listsByName.get(n)),
	});
}

const totalRepos = groups.reduce(
	(s, g) => s + g.lists.reduce((ss, l) => ss + l.repositories.length, 0),
	0,
);
const totalLists = groups.reduce((s, g) => s + g.lists.length, 0);

const fetchedDate = stars.fetchedAt
	? new Date(stars.fetchedAt).toISOString().slice(0, 10)
	: 'unknown';

const lines = [];
lines.push(`# ✨ Awesome AI Stars`);
lines.push('');
lines.push(`> ${cfg.intro}`);
lines.push('');
lines.push(
	`**${totalLists} curated lists · ${totalRepos} repositories · last refreshed ${fetchedDate}**`,
);
lines.push('');
lines.push(
	'If you find this useful, give the repo a ⭐ — it helps others find it too.',
);
lines.push('');
lines.push('---');
lines.push('');
lines.push('## 📑 Table of Contents');
lines.push('');
for (const g of groups) {
	lines.push(`- [${g.heading}](#${slugify(g.heading)})`);
	for (const l of g.lists) {
		lines.push(
			`  - [${l.name}](#${slugify(l.name)}) (${l.repositories.length})`,
		);
	}
}
lines.push('');
lines.push('---');
lines.push('');

for (const g of groups) {
	lines.push(`## ${g.heading}`);
	lines.push('');
	for (const l of g.lists) {
		lines.push(`### ${l.name}`);
		if (l.description) {
			lines.push('');
			lines.push(`> ${l.description}`);
		}
		lines.push('');
		lines.push(renderListTable(l));
		lines.push('');
	}
}

lines.push('---');
lines.push('');
lines.push(
	`_Generated from my actual GitHub stars on ${fetchedDate}. Re-run with \`npm run refresh\` to pull the latest stars and regenerate this file._`,
);
lines.push('');

fs.writeFileSync(README, lines.join('\n'));
console.log(
	`Wrote ${README} — ${totalLists} lists, ${totalRepos} repos, ${groups.length} groups.`,
);
