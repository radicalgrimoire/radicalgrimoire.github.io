import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

function setup() {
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
	const tooltip = {
		hidden: true,
		style: {},
		getBoundingClientRect: () => ({ width: 180, height: 24 }),
		contains: (target) => target === tooltip,
		closest: () => null,
	};
	const icons = ['HouseIcon', 'HouseFilledIcon', 'CalendarIcon'].map((name) => {
		const icon = {
			dataset: { edsIconName: name },
			hidden: false,
			querySelector: () => ({ removeAttribute: () => {} }),
			getBoundingClientRect: () => ({ left: 10, top: 10, bottom: 82, width: 72 }),
			contains: (target) => target === icon,
			closest: () => icon,
		};
		return icon;
	});
	const elements = {
		'[data-eds-icon-search]': search,
		'[data-eds-icon-query]': input,
		'[data-eds-icon-count]': count,
		'[data-eds-icon-empty]': empty,
		'[data-eds-icon-tooltip]': tooltip,
	};
	const handlers = {};
	const gallery = {
		querySelector: (selector) => elements[selector],
		querySelectorAll: () => icons,
		addEventListener: (type, handler) => { handlers[type] = handler; },
	};
	const document = {
		querySelector: () => gallery,
		addEventListener: (type, handler) => { handlers[type] = handler; },
	};
	const window = { innerWidth: 320, innerHeight: 640, addEventListener: () => {} };
	runInNewContext(readFileSync('public/scripts/eds-icon-search.js', 'utf8'), { document, window });
	return { search, input, count, empty, tooltip, icons, handlers };
}

test('icon search filters case-insensitively and restores the list when cleared', () => {
	const { search, input, count, empty, icons } = setup();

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

test('hovered icon name floats within the viewport and can be dismissed', () => {
	const { tooltip, icons, handlers } = setup();
	const icon = icons[0];
	handlers.pointerover({ target: icon, pointerType: 'mouse' });
	assert.equal(tooltip.hidden, false);
	assert.equal(tooltip.textContent, 'HouseIcon');
	assert.equal(tooltip.style.left, '8px');
	assert.equal(tooltip.style.top, '82px');

	handlers.pointerout({ target: icon, relatedTarget: tooltip });
	assert.equal(tooltip.hidden, false);
	handlers.keydown({ key: 'Escape' });
	assert.equal(tooltip.hidden, true);
	handlers.pointerover({ target: icon, pointerType: 'mouse' });
	assert.equal(tooltip.hidden, true);
	handlers.pointerout({ target: icon, relatedTarget: null });
	handlers.pointerover({ target: icon, pointerType: 'touch' });
	assert.equal(tooltip.hidden, true);
});
