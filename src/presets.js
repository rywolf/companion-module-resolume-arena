import { combineRgb } from '@companion-module/base'

const WHITE = combineRgb(255, 255, 255)
const BLACK = combineRgb(0, 0, 0)

const LOOKS = [
	{ name: 'Red', bgcolor: combineRgb(200, 0, 0), color: WHITE },
	{ name: 'Orange', bgcolor: combineRgb(255, 120, 0), color: BLACK },
	{ name: 'Yellow', bgcolor: combineRgb(255, 220, 0), color: BLACK },
	{ name: 'Green', bgcolor: combineRgb(0, 130, 0), color: WHITE },
	{ name: 'Cyan', bgcolor: combineRgb(0, 210, 210), color: BLACK },
	{ name: 'Blue', bgcolor: combineRgb(0, 0, 200), color: WHITE },
	{ name: 'Purple', bgcolor: combineRgb(130, 0, 180), color: WHITE },
	{ name: 'White', bgcolor: WHITE, color: BLACK },
]

function button(name, actionId, options, color = WHITE, bgcolor = BLACK) {
	return {
		type: 'button',
		category: 'Lights',
		name,
		style: { text: name, size: 'auto', color, bgcolor },
		steps: [{ down: [{ actionId, options }], up: [] }],
		feedbacks: [],
	}
}

/**
 * Build the ready-made light buttons.
 *
 * @param {number} layer - the layer that drives the lights
 */
export function getLightPresets(layer) {
	const presets = {}

	LOOKS.forEach(({ name, color, bgcolor }, i) => {
		presets[`light_look_${i + 1}`] = button(name, 'triggerClip', { layer, column: i + 1 }, color, bgcolor)
	})
	for (const brightness of [25, 50, 75, 100]) {
		presets[`light_brightness_${brightness}`] = button(`Lights ${brightness}%`, 'lightBrightness', {
			layer,
			brightness,
		})
	}
	presets.light_blackout = button('Lights Blackout', 'lightBlackout', { layer }, WHITE, combineRgb(120, 0, 0))
	presets.light_restore = button('Lights Restore', 'lightRestore', { layer }, WHITE, combineRgb(0, 100, 0))
	presets.light_strobe = button('Strobe', 'lightStrobeStart', { layer, rate: 2 }, BLACK, WHITE)
	presets.light_strobe_stop = button('Strobe Stop', 'lightStrobeStop', { layer })

	return presets
}
