#!/usr/bin/env node
// Merge data/categorized/batch-*.json into a single data/taxonomy.json keyed
// by repo full name. Validates that every repo in stars.json (excluding
// private lists) is covered exactly once.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STARS = path.join(__dirname, '..', 'data', 'stars.json');
const CATEGORIZED = path.join(__dirname, '..', 'data', 'categorized');
const TAXONOMY_CFG = path.join(__dirname, 'taxonomy.config.json');
const OUT = path.join(__dirname, '..', 'data', 'taxonomy.json');

const stars = JSON.parse(fs.readFileSync(STARS, 'utf8'));
const cfg = JSON.parse(fs.readFileSync(TAXONOMY_CFG, 'utf8'));
const privateNames = new Set(cfg.private || []);

const validCategoryIds = new Set(
	cfg.groups.flatMap((g) => g.categories.map((c) => `${g.id}/${c.id}`)),
);

const expectedRepos = new Set();
for (const list of stars.lists) {
	if (privateNames.has(list.name)) continue;
	for (const r of list.repositories) expectedRepos.add(r.name);
}

const merged = {};
const issues = { duplicates: [], badCategory: [], missing: [] };

const batchFiles = fs
	.readdirSync(CATEGORIZED)
	.filter((f) => /^batch-\d+\.json$/.test(f))
	.sort();

for (const f of batchFiles) {
	const arr = JSON.parse(fs.readFileSync(path.join(CATEGORIZED, f), 'utf8'));
	for (const entry of arr) {
		if (!entry.name || !entry.category) continue;
		if (!validCategoryIds.has(entry.category)) {
			issues.badCategory.push({
				name: entry.name,
				category: entry.category,
			});
			continue;
		}
		if (merged[entry.name]) {
			issues.duplicates.push({
				name: entry.name,
				batches: [merged[entry.name]._batch, f],
				categories: [merged[entry.name].category, entry.category],
			});
			// Keep the first one.
			continue;
		}
		merged[entry.name] = { ...entry, _batch: f };
	}
}

for (const r of expectedRepos) {
	if (!merged[r]) issues.missing.push(r);
}

// Strip _batch from output (debug-only).
const final = {};
for (const [k, v] of Object.entries(merged)) {
	const { _batch: _b, ...rest } = v;
	final[k] = rest;
}

fs.writeFileSync(
	OUT,
	JSON.stringify(
		{
			generatedAt: new Date().toISOString(),
			repoCount: Object.keys(final).length,
			repos: final,
		},
		null,
		2,
	),
);

console.log(
	`Merged ${batchFiles.length} batches → ${Object.keys(final).length} repos in ${path.relative(process.cwd(), OUT)}`,
);

if (issues.duplicates.length > 0) {
	console.log(`\n⚠  Duplicates (${issues.duplicates.length}):`);
	for (const d of issues.duplicates.slice(0, 10)) {
		console.log(
			`  - ${d.name} in ${d.batches.join(' & ')} → kept ${d.categories[0]}`,
		);
	}
}
if (issues.badCategory.length > 0) {
	console.log(`\n❌ Invalid categories (${issues.badCategory.length}):`);
	for (const b of issues.badCategory.slice(0, 10)) {
		console.log(`  - ${b.name} → ${b.category}`);
	}
}
if (issues.missing.length > 0) {
	console.log(
		`\n❌ Missing from any batch (${issues.missing.length}/${expectedRepos.size}):`,
	);
	for (const m of issues.missing.slice(0, 10)) {
		console.log(`  - ${m}`);
	}
	if (issues.missing.length > 10)
		console.log(`  … and ${issues.missing.length - 10} more`);
}

if (
	issues.duplicates.length === 0 &&
	issues.badCategory.length === 0 &&
	issues.missing.length === 0
) {
	console.log('\n✓ All checks passed.');
}

// Per-category counts
const counts = {};
for (const v of Object.values(final)) {
	counts[v.category] = (counts[v.category] || 0) + 1;
}
const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
console.log('\nPer-category counts:');
for (const [cat, n] of sorted) {
	console.log(`  ${n.toString().padStart(3)}  ${cat}`);
}
