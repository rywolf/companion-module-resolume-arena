import { Fields, toFloat, toIndex } from './setup.js'

const INT_ONE = { type: 'i', value: 1 }

/**
 * Build the action definitions for the instance.
 *
 * @param {import('./index.js').default} self
 */
export function getActionDefinitions(self) {
	return {
		triggerClip: {
			name: 'Clip: Trigger',
			options: [Fields.Layer(), Fields.Column()],
			callback: ({ options }) => {
				const layer = toIndex(options.layer)
				const column = toIndex(options.column)
				self.setLayerColumn(layer, column)
				self.sendCommand(`/composition/layers/${layer}/clips/${column}/connect`, INT_ONE)
			},
		},
		selectClip: {
			name: 'Clip: Select',
			options: [Fields.Layer(), Fields.Column()],
			callback: ({ options }) => {
				const layer = toIndex(options.layer)
				const column = toIndex(options.column)
				self.sendCommand(`/composition/layers/${layer}/clips/${column}/select`, INT_ONE)
			},
		},
		triggerColumn: {
			name: 'Composition: Trigger Column',
			options: [Fields.Column()],
			callback: ({ options }) => {
				const column = toIndex(options.column)
				self.setCompositionColumn(column)
				self.sendCommand(`/composition/columns/${column}/connect`, INT_ONE)
			},
		},
		compNextCol: {
			name: 'Composition: Next Column',
			options: [Fields.LastColumn()],
			callback: ({ options }) => {
				const last = toIndex(options.lastColumn, 4)
				let column = self.currentCompCol + 1
				if (column > last) column = 1
				self.setCompositionColumn(column)
				self.sendCommand(`/composition/columns/${column}/connect`, INT_ONE)
			},
		},
		compPrvCol: {
			name: 'Composition: Previous Column',
			options: [Fields.LastColumn()],
			callback: ({ options }) => {
				const last = toIndex(options.lastColumn, 4)
				let column = self.currentCompCol - 1
				if (column < 1) column = last
				self.setCompositionColumn(column)
				self.sendCommand(`/composition/columns/${column}/connect`, INT_ONE)
			},
		},
		clearAll: {
			name: 'Composition: Clear All Layers',
			options: [],
			callback: () => {
				self.sendCommand('/composition/disconnectall', INT_ONE)
			},
		},
		masterOpacity: {
			name: 'Composition: Master Opacity',
			options: [Fields.Opacity()],
			callback: ({ options }) => {
				const value = toFloat(options.opacity, 0, 1, 1)
				self.sendCommand('/composition/master', { type: 'f', value })
			},
		},
		selectDeck: {
			name: 'Composition: Select Deck',
			options: [Fields.Deck()],
			callback: ({ options }) => {
				const deck = toIndex(options.deck)
				self.sendCommand(`/composition/decks/${deck}/select`, INT_ONE)
			},
		},
		clearLayer: {
			name: 'Layer: Clear',
			options: [Fields.Layer()],
			callback: ({ options }) => {
				const layer = toIndex(options.layer)
				// The clear button is momentary, so press and release it.
				self.sendCommand(`/composition/layers/${layer}/clear`, INT_ONE)
				self.sendCommand(`/composition/layers/${layer}/clear`, { type: 'i', value: 0 })
			},
		},
		selectLayer: {
			name: 'Layer: Select',
			options: [Fields.Layer()],
			callback: ({ options }) => {
				const layer = toIndex(options.layer)
				self.sendCommand(`/composition/layers/${layer}/select`, INT_ONE)
			},
		},
		layerOpacity: {
			name: 'Layer: Opacity',
			options: [Fields.Layer(), Fields.Opacity()],
			callback: ({ options }) => {
				const layer = toIndex(options.layer)
				const value = toFloat(options.opacity, 0, 1, 1)
				self.sendCommand(`/composition/layers/${layer}/video/opacity`, { type: 'f', value })
			},
		},
		layerBypass: {
			name: 'Layer: Bypass',
			options: [Fields.Layer(), Fields.OnOff()],
			callback: ({ options }) => {
				const layer = toIndex(options.layer)
				self.sendCommand(`/composition/layers/${layer}/bypassed`, { type: 'i', value: Number(options.state) ? 1 : 0 })
			},
		},
		layerSolo: {
			name: 'Layer: Solo',
			options: [Fields.Layer(), Fields.OnOff()],
			callback: ({ options }) => {
				const layer = toIndex(options.layer)
				self.sendCommand(`/composition/layers/${layer}/solo`, { type: 'i', value: Number(options.state) ? 1 : 0 })
			},
		},
		layNextCol: {
			name: 'Layer: Next Column',
			options: [Fields.Layer(), Fields.LastColumn()],
			callback: ({ options }) => {
				const layer = toIndex(options.layer)
				const last = toIndex(options.lastColumn, 4)
				let column = self.getLayerColumn(layer) + 1
				if (column > last) column = 1
				self.setLayerColumn(layer, column)
				self.sendCommand(`/composition/layers/${layer}/clips/${column}/connect`, INT_ONE)
			},
		},
		layPrvCol: {
			name: 'Layer: Previous Column',
			options: [Fields.Layer(), Fields.LastColumn()],
			callback: ({ options }) => {
				const layer = toIndex(options.layer)
				const last = toIndex(options.lastColumn, 4)
				let column = self.getLayerColumn(layer) - 1
				if (column < 1) column = last
				self.setLayerColumn(layer, column)
				self.sendCommand(`/composition/layers/${layer}/clips/${column}/connect`, INT_ONE)
			},
		},
		grpTriggerCol: {
			name: 'Group: Trigger Column',
			options: [Fields.Group(), Fields.Column()],
			callback: ({ options }) => {
				const group = toIndex(options.group)
				const column = toIndex(options.column)
				self.setGroupColumn(group, column)
				self.sendCommand(`/composition/groups/${group}/columns/${column}/connect`, INT_ONE)
			},
		},
		grpNextCol: {
			name: 'Group: Next Column',
			options: [Fields.Group(), Fields.LastColumn()],
			callback: ({ options }) => {
				const group = toIndex(options.group)
				const last = toIndex(options.lastColumn, 4)
				let column = self.getGroupColumn(group) + 1
				if (column > last) column = 1
				self.setGroupColumn(group, column)
				self.sendCommand(`/composition/groups/${group}/columns/${column}/connect`, INT_ONE)
			},
		},
		grpPrvCol: {
			name: 'Group: Previous Column',
			options: [Fields.Group(), Fields.LastColumn()],
			callback: ({ options }) => {
				const group = toIndex(options.group)
				const last = toIndex(options.lastColumn, 4)
				let column = self.getGroupColumn(group) - 1
				if (column < 1) column = last
				self.setGroupColumn(group, column)
				self.sendCommand(`/composition/groups/${group}/columns/${column}/connect`, INT_ONE)
			},
		},
		tempoTap: {
			name: 'Tempo: Tap',
			options: [],
			callback: () => {
				self.sendCommand('/composition/tempocontroller/tempotap', INT_ONE)
			},
		},
		tempoResync: {
			name: 'Tempo: Resync',
			options: [],
			callback: () => {
				self.sendCommand('/composition/tempocontroller/resync', INT_ONE)
			},
		},
		tempoSet: {
			name: 'Tempo: Set BPM',
			options: [
				{
					type: 'number',
					label: 'BPM',
					id: 'bpm',
					min: 20,
					max: 500,
					step: 0.1,
					default: 120,
				},
			],
			callback: ({ options }) => {
				const value = toFloat(options.bpm, 20, 500, 120)
				self.sendCommand('/composition/tempocontroller/tempo', { type: 'f', value })
			},
		},
		custom: {
			name: 'Custom OSC Command',
			options: [
				{
					type: 'textinput',
					label: 'OSC Path',
					id: 'customPath',
					default: '/composition/columns/1/connect',
					useVariables: true,
				},
				{
					type: 'dropdown',
					label: 'Value Type',
					id: 'oscType',
					tooltip: 'The OSC type of the value to send',
					choices: [
						{ id: 'i', label: 'Integer' },
						{ id: 'f', label: 'Float' },
						{ id: 's', label: 'String' },
						{ id: 'none', label: 'No value' },
					],
					default: 'i',
					disableAutoExpression: true,
				},
				{
					type: 'textinput',
					label: 'Value',
					id: 'customValue',
					default: '1',
					useVariables: true,
					isVisibleExpression: "$(options:oscType) != 'none'",
				},
			],
			callback: ({ options }) => {
				const path = String(options.customPath ?? '').trim()
				if (!path.startsWith('/')) {
					self.log('error', `Custom OSC path must start with "/": "${path}"`)
					return
				}

				if (options.oscType === 'none') {
					self.sendCommand(path)
					return
				}

				const raw = String(options.customValue ?? '')
				let arg
				switch (options.oscType) {
					case 'i': {
						const value = parseInt(raw, 10)
						if (Number.isNaN(value)) {
							self.log('error', `Custom OSC value "${raw}" is not an integer`)
							return
						}
						arg = { type: 'i', value }
						break
					}
					case 'f': {
						const value = parseFloat(raw)
						if (Number.isNaN(value)) {
							self.log('error', `Custom OSC value "${raw}" is not a number`)
							return
						}
						arg = { type: 'f', value }
						break
					}
					case 's':
						arg = { type: 's', value: raw }
						break
					default:
						self.log('error', `Unknown OSC value type "${options.oscType}"`)
						return
				}

				self.sendCommand(path, arg)
			},
		},
	}
}
