import { Colors, Fields, toIndex } from './setup.js'

/**
 * Build the feedback definitions for the instance.
 *
 * The module only sends OSC, so these feedbacks reflect the last column that
 * Companion triggered rather than live state from Resolume.
 *
 * @param {import('./index.js').default} self
 */
export function getFeedbackDefinitions(self) {
	return {
		compositionColumn: {
			type: 'boolean',
			name: 'Composition: Column is active',
			description: 'True when the given column was the last composition column triggered from Companion',
			defaultStyle: {
				bgcolor: Colors.green,
				color: Colors.white,
			},
			options: [Fields.Column()],
			callback: ({ options }) => self.currentCompCol === toIndex(options.column),
		},
		layerColumn: {
			type: 'boolean',
			name: 'Layer: Column is active',
			description: 'True when the given clip was the last one triggered on this layer from Companion',
			defaultStyle: {
				bgcolor: Colors.green,
				color: Colors.white,
			},
			options: [Fields.Layer(), Fields.Column()],
			callback: ({ options }) => self.getLayerColumn(toIndex(options.layer)) === toIndex(options.column),
		},
		groupColumn: {
			type: 'boolean',
			name: 'Group: Column is active',
			description: 'True when the given column was the last one triggered on this group from Companion',
			defaultStyle: {
				bgcolor: Colors.green,
				color: Colors.white,
			},
			options: [Fields.Group(), Fields.Column()],
			callback: ({ options }) => self.getGroupColumn(toIndex(options.group)) === toIndex(options.column),
		},
	}
}
