import { combineRgb } from '@companion-module/base'

/**
 * Shared colours used by feedbacks and presets.
 */
export const Colors = {
	white: combineRgb(255, 255, 255),
	black: combineRgb(0, 0, 0),
	darkGrey: combineRgb(40, 40, 40),
	red: combineRgb(200, 0, 0),
	green: combineRgb(0, 160, 0),
	orange: combineRgb(230, 120, 0),
	blue: combineRgb(0, 90, 200),
}

/**
 * The largest column/layer/group index the module will accept.
 * Resolume itself has no fixed upper limit, this only bounds the UI inputs.
 */
export const MAX_INDEX = 1000

/**
 * Coerce an option value to a positive integer, falling back when the value is not usable.
 *
 * @param {unknown} value - the raw option value
 * @param {number} fallback - value to use when the input is not a positive integer
 * @returns {number}
 */
export function toIndex(value, fallback = 1) {
	const num = Math.trunc(Number(value))
	if (!Number.isFinite(num) || num < 1) return fallback
	return num
}

/**
 * Coerce an option value to a float clamped to a range.
 *
 * @param {unknown} value - the raw option value
 * @param {number} min - lower bound
 * @param {number} max - upper bound
 * @param {number} fallback - value to use when the input is not a number
 * @returns {number}
 */
export function toFloat(value, min, max, fallback) {
	const num = Number(value)
	if (!Number.isFinite(num)) return fallback
	return Math.min(max, Math.max(min, num))
}

function numberField(id, label, defaultValue, extra = {}) {
	return {
		type: 'number',
		label,
		id,
		min: 1,
		max: MAX_INDEX,
		default: defaultValue,
		asInteger: true,
		...extra,
	}
}

/**
 * Reusable option field definitions.
 */
export const Fields = {
	Column: (id = 'column') => numberField(id, 'Column', 1),
	Group: (id = 'group') => numberField(id, 'Group', 1),
	Layer: (id = 'layer') => numberField(id, 'Layer', 1),
	Deck: (id = 'deck') => numberField(id, 'Deck', 1),
	LastColumn: (id = 'lastColumn') =>
		numberField(id, 'Last (max) column', 4, {
			tooltip: 'Wraps back to column 1 after this column',
		}),
	Opacity: (id = 'opacity') => ({
		type: 'number',
		label: 'Opacity',
		id,
		min: 0,
		max: 1,
		step: 0.01,
		range: true,
		default: 1,
		tooltip: '0 = fully transparent, 1 = fully opaque',
	}),
	OnOff: (id = 'state') => ({
		type: 'dropdown',
		label: 'State',
		id,
		default: 1,
		choices: [
			{ id: 1, label: 'On' },
			{ id: 0, label: 'Off' },
		],
	}),
}
