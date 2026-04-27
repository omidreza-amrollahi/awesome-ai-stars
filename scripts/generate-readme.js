#!/usr/bin/env node
// Render README.md from data/stars.json + data/taxonomy.json + scripts/taxonomy.config.json.
// Cards layout: top 5 per category get rich cards; the rest go in a collapsible table.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const STARS = path.join(ROOT, 'data', 'stars.json');
const TAXONOMY = path.join(ROOT, 'data', 'taxonomy.json');
const CFG = path.join(__dirname, 'taxonomy.config.json');
const README = path.join(ROOT, 'README.md');

const TOP_N_CARDS = 5;
const ACTIVE_MS = 1000 * 60 * 60 * 24 * 30 * 3; // 3 months
const STALE_MS = 1000 * 60 * 60 * 24 * 30 * 12; // 12 months

const stars = JSON.parse(fs.readFileSync(STARS, 'utf8'));
const taxonomy = JSON.parse(fs.readFileSync(TAXONOMY, 'utf8'));
const cfg = JSON.parse(fs.readFileSync(CFG, 'utf8'));

const repoMeta = new Map();
for (const list of stars.lists) {
	for (const r of list.repositories) {
		if (!repoMeta.has(r.name)) repoMeta.set(r.name, r);
	}
}

const langEmoji = {
	Python: '🐍',
	TypeScript: '🔷',
	JavaScript: '🟨',
	Go: '🐹',
	Rust: '🦀',
	Java: '☕',
	'C++': '➕',
	C: '🇨',
	'C#': '🎯',
	Ruby: '💎',
	Swift: '🦉',
	Kotlin: '🅺',
	Elixir: '💧',
	Shell: '🐚',
	HTML: '🌐',
	'Jupyter Notebook': '📓',
	Bicep: '☁️',
	Dockerfile: '🐳',
	Lua: '🌙',
	PHP: '🐘',
};

function fmtStars(n) {
	if (n >= 10000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
	if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
	return String(n);
}

function fmtLang(lang) {
	if (!lang) return '—';
	const e = langEmoji[lang];
	return e ? `${e} ${lang}` : lang;
}

function freshness(meta) {
	if (meta.archived) return { dot: '🔴', label: 'Archived' };
	if (!meta.pushedAt) return { dot: '⚪', label: 'Unknown' };
	const age = Date.now() - new Date(meta.pushedAt).getTime();
	if (age < ACTIVE_MS) return { dot: '🟢', label: 'Active' };
	if (age < STALE_MS) return { dot: '🟡', label: 'Quiet' };
	return { dot: '🔴', label: 'Dormant' };
}

function escMd(s) {
	if (!s) return '';
	return String(s).replace(/\|/g, '\\|').replace(/\n+/g, ' ').trim();
}

function slug(s) {
	return s
		.toLowerCase()
		.replace(/[^a-z0-9\s-]/g, '')
		.trim()
		.replace(/\s+/g, '-');
}

function renderCard(repo, taxo) {
	const meta = repoMeta.get(repo) || {};
	const fresh = freshness(meta);
	const license =
		meta.license && meta.license !== 'NOASSERTION'
			? `📜 ${meta.license}`
			: null;
	const lang = fmtLang(meta.language);
	const stars = `⭐ ${fmtStars(meta.stars || 0)}`;
	const headerBits = [stars, lang, license, `${fresh.dot} ${fresh.label}`].filter(
		Boolean,
	);

	const lines = [];
	lines.push(`#### [${repo}](${meta.url})`);
	lines.push('');
	lines.push(headerBits.join(' · '));
	lines.push('');
	if (taxo.summary) {
		lines.push(`> ${escMd(taxo.summary)}`);
		lines.push('');
	}
	if (taxo.useIf) {
		lines.push(`**Use if:** ${escMd(taxo.useIf)}`);
		lines.push('');
	}
	if (taxo.tags && taxo.tags.length > 0) {
		lines.push(taxo.tags.map((t) => `\`${t}\``).join(' '));
		lines.push('');
	}
	if (meta.homepage && meta.homepage.startsWith('http')) {
		lines.push(`🔗 [${new URL(meta.homepage).hostname}](${meta.homepage})`);
		lines.push('');
	}
	return lines.join('\n');
}

function renderTableRow(repo, taxo) {
	const meta = repoMeta.get(repo) || {};
	const stars = fmtStars(meta.stars || 0);
	const lang = meta.language || '—';
	const desc = escMd(taxo.summary || meta.description) || '_no description_';
	return `| [${repo}](${meta.url}) | ${stars} | ${lang} | ${desc} |`;
}

// Group repos by category
const byCategory = new Map();
for (const [name, t] of Object.entries(taxonomy.repos)) {
	if (!byCategory.has(t.category)) byCategory.set(t.category, []);
	byCategory.get(t.category).push({ name, taxo: t });
}
// Sort each by stars desc
for (const arr of byCategory.values()) {
	arr.sort((a, b) => {
		const sa = (repoMeta.get(a.name) || {}).stars || 0;
		const sb = (repoMeta.get(b.name) || {}).stars || 0;
		return sb - sa;
	});
}

const totalRepos = [...byCategory.values()].reduce((s, a) => s + a.length, 0);
const totalCategoriesPopulated = [...byCategory.values()].filter(
	(a) => a.length > 0,
).length;
const fetchedDate = stars.fetchedAt
	? new Date(stars.fetchedAt).toISOString().slice(0, 10)
	: 'unknown';

const out = [];

// ─── Hero ──────────────────────────────────────────────────────────
out.push(`# the-ai-builder`);
out.push('');
out.push(
	`> An opinionated, hand-curated reference of GitHub repositories for engineers building LLM-powered apps. Organized by where each tool sits in your stack — pick one from each row and ship.`,
);
out.push('');
out.push(
	`**${totalRepos} curated repos · ${totalCategoriesPopulated} categories · last refreshed ${fetchedDate}**`,
);
out.push('');
out.push(
	'Different from "awesome lists" of demos: every entry has a hand-written summary explaining what it actually does (not the GitHub About blurb), a freshness signal, and the most-used picks call out who they\'re for. The taxonomy is built around the layers of an LLM application — models, frameworks, agents, memory, retrieval, eval, observability — not around how they sound on a launch tweet.',
);
out.push('');
out.push('---');
out.push('');

// ─── How to use ────────────────────────────────────────────────────
out.push('## 🧭 How to use this list');
out.push('');
out.push(
	'Pick a row in **🏗 The Stack** — that\'s the layer you\'re shopping for. The top 5 in each category are presented as cards with a "Use if…" line; the rest are in a collapsible table at the end of each section. Freshness dots: 🟢 active (push within 3 months), 🟡 quiet (3–12 months), 🔴 dormant or archived. Stars are point-in-time as of the last refresh.',
);
out.push('');
out.push(
	'This is curated from my **personal** GitHub stars. If a tool you\'d expect isn\'t here, it\'s because I haven\'t starred it yet, not because I think it\'s bad. PR / issue suggestions welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md).',
);
out.push('');
out.push('---');
out.push('');

// ─── ToC ───────────────────────────────────────────────────────────
out.push('## 📑 Table of Contents');
out.push('');
for (const g of cfg.groups) {
	const groupSize = g.categories.reduce(
		(s, c) => s + (byCategory.get(`${g.id}/${c.id}`)?.length || 0),
		0,
	);
	if (groupSize === 0) continue;
	out.push(`- [${g.heading}](#${slug(g.heading)}) (${groupSize})`);
	for (const c of g.categories) {
		const arr = byCategory.get(`${g.id}/${c.id}`);
		if (!arr || arr.length === 0) continue;
		out.push(`  - [${c.heading}](#${slug(c.heading)}) (${arr.length})`);
	}
}
out.push('');
out.push('---');
out.push('');

// ─── Body ──────────────────────────────────────────────────────────
for (const g of cfg.groups) {
	const groupSize = g.categories.reduce(
		(s, c) => s + (byCategory.get(`${g.id}/${c.id}`)?.length || 0),
		0,
	);
	if (groupSize === 0) continue;
	out.push(`## ${g.heading}`);
	out.push('');
	if (g.intro) {
		out.push(`_${g.intro}_`);
		out.push('');
	}

	for (const c of g.categories) {
		const arr = byCategory.get(`${g.id}/${c.id}`);
		if (!arr || arr.length === 0) continue;
		out.push(`### ${c.heading}`);
		out.push('');
		if (c.description) {
			out.push(c.description);
			out.push('');
		}

		const top = arr.slice(0, TOP_N_CARDS);
		const rest = arr.slice(TOP_N_CARDS);

		for (const { name, taxo } of top) {
			out.push(renderCard(name, taxo));
		}

		if (rest.length > 0) {
			out.push(`<details>`);
			out.push(`<summary>Show ${rest.length} more</summary>`);
			out.push('');
			out.push(`| Repo | ⭐ | Language | What it does |`);
			out.push(`|------|--:|----------|--------------|`);
			for (const { name, taxo } of rest) {
				out.push(renderTableRow(name, taxo));
			}
			out.push('');
			out.push(`</details>`);
			out.push('');
		}
	}

	out.push('---');
	out.push('');
}

// ─── Footer ────────────────────────────────────────────────────────
out.push('## 📡 Methodology');
out.push('');
out.push(
	`Curated from my personal GitHub stars (${stars.repoCount} starred across ${stars.listCount} lists). Each repo is fetched live via GitHub's GraphQL API (\`scripts/fetch-stars.js\`), its README is fetched via REST (\`scripts/fetch-readmes.js\`), and the categorization + summaries are written by hand using the README as source of truth — not the GitHub "About" blurb.`,
);
out.push('');
out.push(
	'To refresh: `npm run refresh`. To re-categorize after adding new stars: `npm run categorize`. The full pipeline is in `scripts/`.',
);
out.push('');
out.push('## 🤝 Contributing');
out.push('');
out.push(
	'See [CONTRIBUTING.md](./CONTRIBUTING.md). The short version: this is curated from my personal stars, but PRs that fix incorrect summaries, suggest a better category, or point out a tool I should know about are welcome.',
);
out.push('');
out.push(`_Last refreshed: ${fetchedDate}_`);
out.push('');

fs.writeFileSync(README, out.join('\n'));
console.log(
	`Wrote ${README} — ${totalRepos} repos in ${totalCategoriesPopulated} categories.`,
);
