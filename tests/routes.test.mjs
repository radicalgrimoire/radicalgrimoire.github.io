import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { postPath } from './post-paths.mjs';
import { defaultIcons as astryxDefaultIcons } from '../node_modules/@astryxdesign/core/dist/Icon/defaultIcons.js';

const inventory = JSON.parse(readFileSync('tests/fixtures/legacy-urls.json', 'utf8'));

function page(url) {
	return readFileSync(join('dist', ...url.split('/').filter(Boolean), 'index.html'), 'utf8');
}

function assertRedirect(from, target) {
	const html = page(from);
	assert.ok(html.includes(`<link rel="canonical" href="${target}">`), from);
	assert.ok(html.includes(`<noscript><meta http-equiv="refresh" content="0; url=${target}"></noscript>`), from);
	assert.ok(html.includes(`<a href="${target}">`), from);
	const script = html.match(/<script>([\s\S]*?)<\/script>/);
	assert.ok(script, `Missing redirect script at ${from}`);
	let destination;
	const location = { search: '?filter=test', hash: '#section', replace: (value) => { destination = value; } };
	runInNewContext(script[1], { window: { location } });
	assert.equal(destination, `${target}?filter=test#section`, from);
}

test('all inventoried Jekyll post URLs are canonical and prior Astro URLs redirect', () => {
	assert.equal(inventory.posts.length, 48);
	for (const [id, legacy] of inventory.posts) {
		assert.equal(`/${postPath(id)}/`, legacy, id);
		assert.match(page(legacy), /<article\b/, legacy);
		assertRedirect(`/posts/${id}/`, legacy);
	}
	assert.equal(`/${postPath('2026-08-23-vs-carp')}/`, '/20260824-vs-carp/');
});

test('all documents use their Markdown paths and former URLs are not generated', () => {
	const root = join('src', 'content', 'docs');
	const files = readdirSync(root, { recursive: true, withFileTypes: true })
		.filter((entry) => entry.isFile() && entry.name.endsWith('.md'));
	for (const file of files) {
		const path = join(file.parentPath, file.name);
		const id = relative(root, path).split(sep).join('/').replace(/\.md$/, '').replace(/\/index$/, '');
		assert.doesNotMatch(readFileSync(path, 'utf8'), /^permalink:/m, path);
		assert.match(page(`/${id}/`), /<article\b/, id);
	}

	assert.equal(inventory.documents.length, 36);
	for (const [id, legacy] of inventory.documents) {
		const target = `/${id}/`;
		assert.match(page(target), /<article\b/, target);
		assert.equal(existsSync(join('dist', 'documents', ...id.split('/'), 'index.html')), false, id);
		if (legacy !== target) {
			assert.equal(existsSync(join('dist', ...legacy.split('/').filter(Boolean), 'index.html')), false, legacy);
		}
	}
});

test('document listings and breadcrumbs use canonical category paths', () => {
	assert.ok(page('/documents/').includes('href="/perforce/"'));
	assert.ok(page('/perforce/').includes('href="/perforce/configure-p4v/"'));
	const html = page('/perforce/configure-p4v/');
	const breadcrumbs = html.match(/<nav[^>]*aria-label="Breadcrumb"[\s\S]*?<\/nav>/)?.[0];
	assert.ok(breadcrumbs);
	assert.ok(breadcrumbs.includes('href="/documents/"'));
	assert.ok(breadcrumbs.includes('href="/perforce/"'));
	assert.match(breadcrumbs, /aria-current="page"[^>]*>P4V の設定/);
	assert.ok(page('/test/').includes('href="/test/github-alert-blocks/"'));
});

test('the removed mail test form has no generated route', () => {
	assert.equal(existsSync(join('dist', 'test', 'mail', 'index.html')), false);
});

test('EDS lab links to five category pages with their samples', () => {
	assert.ok(page('/test/').includes('href="/test/eds-lab/"'));
	const index = page('/test/eds-lab/');
	for (const section of ['display', 'input', 'navigation', 'foundations', 'overlay']) {
		assert.ok(index.includes(`href="/test/eds-lab-${section}/"`), section);
		assert.ok(page(`/test/eds-lab-${section}/`).includes(`id="eds-${section}"`), section);
		assert.ok(page(`/test/eds-lab-${section}/`).includes('href="/test/eds-lab/"'), section);
	}
	const html = page('/test/eds-lab-foundations/');
	for (const icon of [
		'HouseIcon', 'HouseFilledIcon', 'TalkBubbleIcon', 'TalkBubbleDotsIcon',
		'FolderClosedIcon', 'FolderOpenIcon', 'CalendarIcon', 'CalendarCheckIcon',
		'FileLinesIcon', 'FileIcon',
	]) {
		assert.ok(html.includes(`>${icon}</span>`), icon);
	}
	for (const section of ['input', 'navigation', 'overlay']) {
		const interactive = page(`/test/eds-lab-${section}/`);
		assert.match(interactive, /<astro-island[^>]*client="visible"[^>]*>/);
		assert.ok(interactive.includes('操作のサンプルを試すには JavaScript が必要です。'));
	}
	assert.doesNotMatch(page('/test/github-alert-blocks/'), /id="eds-display"/);
});

test('EDS foundations page lists every low-density token', () => {
	const css = readFileSync(join('node_modules', '@epicgames', 'eds-tokens', 'dist', 'low-density', 'tokens.css'), 'utf8');
	const expected = [...css.matchAll(/^\s*--([\w-]+):\s*([^;]+);/gm)].map((match) => match[1]).sort();
	const html = page('/test/eds-lab-foundations/');
	const shown = [...html.matchAll(/data-eds-token="([^"]+)"/g)].map((match) => match[1]).sort();
	assert.ok(expected.length > 0);
	assert.deepEqual(shown, expected);
});

test('EDS lab shows a sample for every public component family', () => {
	const declaration = readFileSync(join('node_modules', '@epicgames', 'eds-react', 'dist', 'index.d.ts'), 'utf8');
	const families = [...declaration.matchAll(/^export \* from "\.\/([^"]+)";/gm)]
		.map((match) => match[1].split('/')[0])
		.filter((name) => !['icons', 'theme', 'utils'].includes(name));
	families.push('Text', 'Box', 'VisuallyHidden', 'BaseButton', 'BaseComboBox', 'BaseTable');
	const headings = ['display', 'input', 'navigation', 'foundations', 'overlay']
		.flatMap((section) => [...page(`/test/eds-lab-${section}/`).matchAll(/<h3>([^<]+)<\/h3>/g)].map((match) => match[1]));
	const missing = families.filter((family) => !headings.some((heading) => new RegExp(`\\b${family}\\b`).test(heading)));
	assert.deepEqual(missing, [], 'Missing samples for public component families');
});

test('EDS icon gallery is linked and renders every icon without JavaScript', () => {
	assert.ok(page('/test/').includes('href="/test/eds-icons/"'));
	assert.ok(page('/test/eds-lab/').includes('href="/test/eds-icons/"'));
	const html = page('/test/eds-icons/');
	const items = [...html.matchAll(/<li class="eds-icons-item" data-eds-icon-name="([^"]+)">([\s\S]*?)<\/li>/g)];
	const expected = readdirSync(join('node_modules', '@epicgames', 'eds-react', 'dist', 'icons'))
		.filter((name) => name.endsWith('Icon.js'))
		.map((name) => name.slice(0, -3))
		.sort();
	assert.ok(expected.length > 0);
	assert.deepEqual(items.map((item) => item[1]).sort(), expected);
	for (const [_, name, content] of items) {
		assert.ok(content.includes('<svg'), name);
		assert.ok(content.includes('<details class="eds-icons-card" name="eds-icons">'), name);
		assert.ok(content.includes(`<summary title="${name}" aria-label="${name}">`), name);
		assert.ok(content.includes(`>${name}</span>`), name);
	}
	for (const name of [
		'HouseIcon', 'HouseFilledIcon', 'TalkBubbleIcon', 'TalkBubbleDotsIcon',
		'FolderClosedIcon', 'FolderOpenIcon', 'CalendarIcon', 'CalendarCheckIcon',
		'FileLinesIcon', 'FileIcon',
	]) {
		assert.ok(items.some((item) => item[1] === name), name);
	}
	assert.match(html, /data-eds-icon-search hidden/);
	assert.match(html, /for="eds-icon-query"/);
	assert.ok(html.includes(`data-eds-icon-count>${expected.length}件`));
});

test('Astryx icon gallery is linked and renders every built-in icon without JavaScript', () => {
	assert.ok(page('/test/').includes('href="/test/astryx-icons/"'));
	assert.ok(page('/test/astryx-ui-lab/').includes('href="/test/astryx-icons/"'));
	const html = page('/test/astryx-icons/');
	const items = [...html.matchAll(/<li class="eds-icons-item" data-eds-icon-name="([^"]+)">([\s\S]*?)<\/li>/g)];
	const expected = Object.keys(astryxDefaultIcons).sort();
	assert.ok(expected.length > 0);
	assert.deepEqual(items.map((item) => item[1]).sort(), expected);
	for (const [_, name, content] of items) {
		assert.ok(content.includes('<svg'), name);
		assert.ok(content.includes(`<summary title="${name}" aria-label="${name}"`), name);
		assert.ok(content.includes(`>${name}</span>`), name);
	}
	assert.match(html, /data-eds-icon-search hidden/);
	assert.match(html, /for="astryx-icon-query"/);
	assert.ok(html.includes(`data-eds-icon-count>${expected.length}件`));
});

test('category indexes are listed alphabetically and keep their index layout', () => {
	const categories = ['/lore/', '/nsfw-ish/', '/perforce/', '/test/'];
	const html = page('/documents/');
	const directory = html.match(/<ul class="docs-directory">([\s\S]*?)<\/ul>/);
	const sidebar = html.match(/<ul class="sidebar-docs-categories"[^>]*>([\s\S]*?)<\/ul>/);
	assert.ok(directory);
	assert.ok(sidebar);
	for (const section of [directory[1], sidebar[1]]) {
		assert.deepEqual([...section.matchAll(/<a href="([^"]+)"/g)].map((match) => match[1]), categories);
	}
	for (const url of categories) {
		assert.match(page(url), /<article class="docs-index">/, url);
	}
	assert.match(page('/perforce/configure-p4v/'), /<article class="post-article docs-article">/);
});

test('second-level document categories are collapsible accordions', () => {
	const html = page('/perforce/');
	const accordions = [...html.matchAll(/<details class="docs-group" name="docs-groups">([\s\S]*?)<\/details>/g)];
	assert.equal(accordions.length, 3);
	assert.deepEqual(accordions.map((accordion) => accordion[1].match(/<h3>([^<]+)<\/h3>/)?.[1]), [
		'ユーザー操作', 'サーバー管理', 'トラブル対応',
	]);
	assert.ok(accordions.every((accordion) => /<summary class="docs-group-heading">/.test(accordion[1])));
	assert.match(accordions[1][1], /href="\/perforce\/commit-edge-server-setup\/"/);
});
