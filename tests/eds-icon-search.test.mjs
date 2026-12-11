import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

test('icon search filters case-insensitively and restores the list when cleared', () => {
	const search = { hidden: true };
	const input = {
		value: '',
		addEventListener(type, handler) {
			assert.equal(type, 'input');
			this.onInput = handler;
		},
	};
	const count = {};
	const empty = { hidden: true };
	const icons = ['HouseIcon', 'HouseFilledIcon', 'CalendarIcon'].map((name) => ({
		dataset: { edsIconName: name }, hidden: false,
	}));
	const elements = {
		'[data-eds-icon-search]': search,
		'[data-eds-icon-query]': input,
		'[data-eds-icon-count]': count,
		'[data-eds-icon-empty]': empty,
	};
	const gallery = {
		querySelector: (selector) => elements[selector],
		querySelectorAll: () => icons,
	};
	const document = { querySelector: () => gallery };
	runInNewContext(readFileSync('public/scripts/eds-icon-search.js', 'utf8'), { document });

	assert.equal(search.hidden, false);
	assert.equal(count.textContent, '3件');
	input.value = '  hOuSe  ';
	input.onInput();
	assert.deepEqual(icons.map((icon) => icon.hidden), [false, false, true]);
	assert.equal(count.textContent, '2件');
	assert.equal(empty.hidden, true);

	input.value = 'missing';
	input.onInput();
	assert.ok(icons.every((icon) => icon.hidden));
	assert.equal(count.textContent, '0件');
	assert.equal(empty.hidden, false);

	input.value = '';
	input.onInput();
	assert.ok(icons.every((icon) => !icon.hidden));
	assert.equal(count.textContent, '3件');
	assert.equal(empty.hidden, true);
});
