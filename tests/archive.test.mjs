import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { postPath } from './post-paths.mjs';

test('archive renders all posts, filters, navigation, and preview hooks', () => {
	const html = readFileSync('dist/archive/index.html', 'utf8');
	const posts = readdirSync('src/content/posts').filter((name) => name.endsWith('.md'));
	assert.equal([...html.matchAll(/data-archive-post\b/g)].length, posts.length);
	for (const post of posts) {
		assert.ok(html.includes(`href="/${postPath(post.slice(0, -3))}/"`), `Missing ${post}`);
	}
	for (const text of [
		'<title>discover | GadgetLogs</title>',
		'<h1 tabindex="-1">discover</h1>',
		'data-filter-status',
		'archive-page-filters-category',
		'archive-page-filters-tag',
		'data-archive-pagination',
		'data-archive-reader',
		'/scripts/archive-filters.js',
		'/scripts/archive-reader.js',
		'<noscript>',
	]) assert.ok(html.includes(text), `Missing ${text}`);
	const sidebar = html.match(/<nav class="sidebar-nav"[\s\S]*?<\/nav>/)?.[0];
	const main = html.match(/<main class="site-main"[\s\S]*?<\/main>/)?.[0];
	assert.ok(sidebar);
	assert.ok(main);
	assert.doesNotMatch(sidebar, /data-filter-trigger|data-archive-filters/);
	for (const type of ['category', 'tag']) {
		assert.match(main, new RegExp(`data-filter-trigger="${type}"`));
		assert.match(main, new RegExp(`id="archive-page-filters-${type}"`));
	}
	assert.match(main, /class="[^"]*archive-category archive-color-configured-\d+[^"]*"[^>]*><span[^>]*>baseball<\/span>/);
	assert.match(main, /data-archive-pagination[^>]*hidden/);
	assert.match(main, /aria-label="Archive pagination"/);
	assert.doesNotMatch(main, /<li[^>]*data-archive-post[^>]*\shidden(?:\s|>)/);
	const post = readFileSync('dist/20260817-vs-dragons/index.html', 'utf8');
	assert.ok(post.includes('href="/archive/">← discover</a>'));
	assert.ok(post.includes('/scripts/archive-post-preview.js'));
});

function filterHarness(initialUrl = 'https://example.test/archive/') {
	const element = (dataset = {}) => ({
		dataset, hidden: false, disabled: false, textContent: '', handlers: {}, style: {},
		addEventListener(type, handler) { this.handlers[type] = handler; },
		setAttribute(name, value) { this[name] = value; },
		removeAttribute() {},
		contains() { return true; },
	});
	const posts = Array.from({ length: 25 }, (_, index) => element({
		categories: JSON.stringify([index < 10 ? 'baseball' : 'tech']),
		tags: JSON.stringify([index % 2 ? 'odd' : 'even']),
		year: index < 16 ? '2026' : '2025',
	}));
	const panel = element({ filterPanelType: 'category' });
	const clear = element();
	const status = element();
	const years = element();
	const pagination = element();
	const option = element({ filterType: 'category', filterValue: 'baseball' });
	const tag = element({ filterType: 'tag', filterValue: 'even' });
	const trigger = element({ filterTrigger: 'category' });
	trigger.querySelector = () => element();
	trigger.rect = { left: 240, top: 100, bottom: 140 };
	trigger.getBoundingClientRect = () => trigger.rect;
	const document = {
		documentElement: {},
		querySelectorAll(selector) {
			return ({
				'[data-archive-filters]': [panel],
				'[data-filter-clear]': [clear],
				'[data-archive-post]': posts,
				'[data-filter-trigger]': [trigger],
				'[data-filter-type]': [option, tag],
			})[selector];
		},
		querySelector(selector) {
			return ({
				'[data-filter-status]': status, '[data-archive-years]': years,
				'[data-archive-pagination]': pagination,
				'.archive-page': { scrollIntoView() {} },
			})[selector];
		},
	};
	const window = {
		location: { href: initialUrl, search: new URL(initialUrl).search },
		innerWidth: 800, innerHeight: 600,
		getComputedStyle() { return { fontSize: '16px' }; },
		addEventListener(type, handler) { this[type] = handler; },
		dispatchEvent(event) { this[event.type]?.(event); },
		history: {
			pushState(_state, _title, url) {
				window.location.href = String(url);
				window.location.search = url.search;
			},
		},
	};
	class HTMLElement {
		showPopover() {}
	}
	class Event {
		constructor(type) { this.type = type; }
	}
	runInNewContext(readFileSync('public/scripts/archive-filters.js', 'utf8'), {
		document, window, HTMLElement, Event, URL, URLSearchParams,
	});
	const click = (button) => panel.handlers.click({ target: { closest: () => button } });
	return { posts, pagination, status, clear, option, tag, window, click, panel, trigger };
}

test('filter popover stays near its trigger and within the viewport', () => {
	const { panel, trigger, window } = filterHarness();
	panel.handlers.beforetoggle({ newState: 'open' });
	assert.equal(panel.style.left, '240px');
	assert.equal(panel.style.top, '148px');

	trigger.rect = { left: 750, top: 500, bottom: 540 };
	window.scroll();
	assert.equal(panel.style.left, '496px');
	assert.equal(panel.style.top, '204px');

	panel.handlers.beforetoggle({ newState: 'closed' });
	trigger.rect = { left: 20, top: 20, bottom: 60 };
	window.resize();
	assert.equal(panel.style.left, '496px');
	assert.equal(panel.style.top, '204px');
});

test('archive filtering, pagination, and URL history remain in sync', () => {
	const archive = filterHarness();
	const visible = () => archive.posts.filter((post) => !post.hidden).length;
	assert.equal(visible(), 16);
	assert.equal(archive.pagination.dataset.page, '1');
	assert.equal(archive.pagination.dataset.count, '2');
	archive.window.dispatchEvent({ type: 'archive-pagination-change', detail: 2 });
	assert.equal(visible(), 9);
	assert.equal(archive.pagination.dataset.page, '2');
	assert.equal(new URL(archive.window.location.href).searchParams.get('page'), '2');
	archive.window.dispatchEvent({ type: 'archive-pagination-change', detail: 3 });
	assert.equal(archive.pagination.dataset.page, '2');
	assert.equal(new URL(archive.window.location.href).searchParams.get('page'), '2');
	archive.click(archive.option);
	assert.equal(visible(), 10);
	assert.equal(archive.pagination.dataset.page, '1');
	assert.equal(archive.pagination.dataset.count, '1');
	assert.equal(archive.option['aria-pressed'], 'true');
	assert.equal(new URL(archive.window.location.href).searchParams.has('page'), false);
	archive.click(archive.tag);
	assert.equal(visible(), 5);
	assert.equal(archive.status.textContent, 'baseball / even: 5件');
	archive.clear.handlers.click();
	assert.equal(visible(), 16);
	assert.equal(archive.status.hidden, true);
	archive.window.location.search = '?category=unknown&page=999';
	archive.window.popstate();
	assert.equal(visible(), 0);
	assert.equal(archive.pagination.dataset.page, '1');
	assert.equal(archive.pagination.dataset.count, '1');
});
