import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { parse } from 'yaml';
import { contentUpdateHistory } from '../src/lib/update-history.ts';
import { postPath } from './post-paths.mjs';

test('Git history records the latest content commit, including renames', (t) => {
	const cwd = mkdtempSync(join(tmpdir(), 'home-updates-'));
	t.after(() => rmSync(cwd, { recursive: true, force: true }));
	const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
	git('init', '-q');
	git('config', 'user.name', 'Test');
	git('config', 'user.email', 'test@example.test');
	mkdirSync(join(cwd, 'src', 'content', 'posts'), { recursive: true });
	mkdirSync(join(cwd, 'src', 'content', 'docs'), { recursive: true });
	const post = 'src/content/posts/old.md';
	const renamed = 'src/content/posts/new name.md';
	const doc = 'src/content/docs/資料.md';
	writeFileSync(join(cwd, post), 'post');
	writeFileSync(join(cwd, doc), 'doc');
	const commit = (date, message) => {
		git('add', '-A');
		execFileSync('git', ['commit', '-qm', message], {
			cwd, env: { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date },
		});
	};
	commit('2025-01-01T00:00:00Z', 'initial');
	writeFileSync(join(cwd, doc), 'updated');
	commit('2025-01-02T00:00:00Z', 'update doc');
	git('mv', post, renamed);
	commit('2025-01-03T00:00:00Z', 'rename post');
	writeFileSync(join(cwd, 'src', 'content', 'docs', 'untracked.md'), 'new');

	const history = contentUpdateHistory(cwd);
	assert.equal(history.get(doc)?.toISOString(), '2025-01-02T00:00:00.000Z');
	assert.equal(history.get(renamed)?.toISOString(), '2025-01-03T00:00:00.000Z');
	assert.equal(history.has('src/content/docs/untracked.md'), false);

	writeFileSync(join(cwd, '.git', 'shallow'), `${git('rev-parse', 'HEAD')}\n`);
	assert.throws(() => contentUpdateHistory(cwd), /Full Git history is required/);
});

test('home shows the configured number of latest posts and documents with their update dates', () => {
	const files = execFileSync('git', ['ls-files', '-z', '--', 'src/content/posts'], {
		encoding: 'utf8',
	}).split('\0').filter((path) => path.endsWith('.md'));
	files.push(...execFileSync('git', ['ls-files', '-z', '--', 'src/content/docs'], {
		encoding: 'utf8',
	}).split('\0').filter((path) => path.endsWith('.md')));
	const expected = files.map((path) => {
		const timestamp = execFileSync('git', ['log', '-1', '--format=%ct', '--', path], {
			encoding: 'utf8',
		}).trim();
		assert.ok(timestamp, `Missing Git history for ${path}`);
		const isPost = path.startsWith('src/content/posts/');
		const id = path.replace(/^src\/content\/(?:posts|docs)\//, '').replace(/\.md$/, '');
		const docId = id.replace(/\/index$/, '');
		const url = isPost ? `/${postPath(id)}/` : `/${docId}/`;
		const type = isPost ? 'Posts' : docId === 'test' || docId.startsWith('test/') ? 'Test' : 'Docs';
		return { path, url, type, date: new Date(Number(timestamp) * 1000).toISOString() };
	}).sort((a, b) => b.date.localeCompare(a.date) || a.path.localeCompare(b.path));

	const html = readFileSync('dist/index.html', 'utf8');
	const { timezone, latest_notes_count: limit } = parse(readFileSync('site.config.yml', 'utf8'));
	const rendered = [...html.matchAll(/<li class="note-item"([^>]*)>([\s\S]*?)<\/li>/g)];
	const items = rendered
		.filter((match) => !/\shidden(?:\s|=|$)/.test(match[1]))
		.map((match) => match[2]);
	assert.equal(items.length, Math.min(limit, expected.length));
	assert.ok(html.includes('<h1 id="dashboard-title">Dashboard</h1>'));
	assert.ok(html.includes('<h2 id="latest-notes" class="home-notes-heading">Latest Notes</h2>'));
	assert.ok(html.includes('<span class="giants-calendar-label">GIANTS SCHEDULE</span>'));
	assert.ok(html.includes('<h2 id="giants-calendar-month"></h2>'));
	assert.ok(html.includes(`記事と資料の最新${limit}件を更新順に表示しています。`));
	assert.ok(html.includes('id="giants-calendar"'));
	assert.ok(html.includes('data-calendar-mode="week"'));
	assert.ok(html.includes('src="/scripts/giants-calendar.js"'));
	assert.ok(!html.includes('home-filters.js'));
	assert.ok(!html.includes('role="tablist"'));
	assert.ok(!html.includes('role="tabpanel"'));
	assert.ok(html.indexOf('id="dashboard-title"') < html.indexOf('id="giants-calendar"'));
	assert.ok(html.indexOf('id="giants-calendar"') < html.indexOf('id="latest-notes"'));
	assert.ok(html.indexOf('id="latest-notes"') < html.indexOf('<ol class="note-list"'));
	for (const [index, item] of items.entries()) {
		assert.ok(item.includes(`href="${expected[index].url}"`), expected[index].path);
		assert.ok(item.includes(`datetime="${expected[index].date}"`), expected[index].path);
		assert.ok(item.includes(`<span class="note-type">${expected[index].type}</span>`), expected[index].path);
		const date = new Date(expected[index].date);
		const parts = new Intl.DateTimeFormat('en-GB', {
			timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit',
		}).formatToParts(date);
		const part = (type) => parts.find((value) => value.type === type).value;
		const month = new Intl.DateTimeFormat('en-US', { timeZone: timezone, month: 'short' }).format(date);
		assert.ok(item.includes(`<span>${month}</span><strong>${part('day')}</strong><span>${part('year')}</span>`));
	}
	assert.equal(rendered.length, Math.min(limit, expected.length));
	for (const [index, item] of expected.slice(0, limit).entries()) {
		assert.ok(rendered[index][2].includes(`href="${item.url}"`), item.path);
	}
	assert.match(html, /class="note-category archive-color-(?:configured-\d+|other)"/);
});
