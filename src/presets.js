import { Colors } from './setup.js'

const PRESET_COLUMNS = 8
const PRESET_LAYERS = 4

function button(name, text, actions, feedbacks = [], style = {}) {
	return {
		type: 'simple',
		name,
		style: {
			text,
			size: 'auto',
			color: Colors.white,
			bgcolor: Colors.black,
			...style,
		},
		steps: [
			{
				down: actions,
				up: [],
			},
		],
		feedbacks,
	}
}

/**
 * Build the preset structure and definitions for the instance.
 */
export function getPresetDefinitions() {
	const presets = {}
	const composition = []
	const layers = []
	const tempo = []

	for (let column = 1; column <= PRESET_COLUMNS; column++) {
		const id = `composition_column_${column}`
		presets[id] = button(
			`Trigger column ${column}`,
			`Col ${column}`,
			[{ actionId: 'triggerColumn', options: { column } }],
			[
				{
					feedbackId: 'compositionColumn',
					options: { column },
					style: { bgcolor: Colors.green, color: Colors.white },
				},
			],
		)
		composition.push(id)
	}

	presets.composition_next = button(
		'Next column',
		'Col\\n>',
		[{ actionId: 'compNextCol', options: { lastColumn: PRESET_COLUMNS } }],
		[],
		{ bgcolor: Colors.blue },
	)
	presets.composition_prev = button(
		'Previous column',
		'Col\\n<',
		[{ actionId: 'compPrvCol', options: { lastColumn: PRESET_COLUMNS } }],
		[],
		{ bgcolor: Colors.blue },
	)
	presets.composition_clear = button('Clear all layers', 'Clear\\nAll', [{ actionId: 'clearAll', options: {} }], [], {
		bgcolor: Colors.red,
	})
	composition.push('composition_next', 'composition_prev', 'composition_clear')

	for (let layer = 1; layer <= PRESET_LAYERS; layer++) {
		const clearId = `layer_${layer}_clear`
		presets[clearId] = button(
			`Clear layer ${layer}`,
			`Clear\\nL${layer}`,
			[{ actionId: 'clearLayer', options: { layer } }],
			[],
			{ bgcolor: Colors.darkGrey },
		)
		const nextId = `layer_${layer}_next`
		presets[nextId] = button(
			`Layer ${layer} next clip`,
			`L${layer}\\n>`,
			[{ actionId: 'layNextCol', options: { layer, lastColumn: PRESET_COLUMNS } }],
			[],
			{ bgcolor: Colors.blue },
		)
		const prevId = `layer_${layer}_prev`
		presets[prevId] = button(
			`Layer ${layer} previous clip`,
			`L${layer}\\n<`,
			[{ actionId: 'layPrvCol', options: { layer, lastColumn: PRESET_COLUMNS } }],
			[],
			{ bgcolor: Colors.blue },
		)
		layers.push(clearId, nextId, prevId)
	}

	presets.tempo_tap = button('Tap tempo', 'Tap\\nTempo', [{ actionId: 'tempoTap', options: {} }], [], {
		bgcolor: Colors.orange,
	})
	presets.tempo_resync = button('Resync', 'Resync', [{ actionId: 'tempoResync', options: {} }], [], {
		bgcolor: Colors.orange,
	})
	tempo.push('tempo_tap', 'tempo_resync')

	const structure = [
		{ id: 'composition', name: 'Composition', definitions: composition },
		{ id: 'layers', name: 'Layers', definitions: layers },
		{ id: 'tempo', name: 'Tempo', definitions: tempo },
	]

	return { structure, presets }
}
