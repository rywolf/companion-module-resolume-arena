import { InstanceBase, InstanceStatus, Regex } from '@companion-module/base'
import { getActionDefinitions } from './actions.js'
import { getFeedbackDefinitions } from './feedbacks.js'
import { getPresetDefinitions } from './presets.js'
import { upgrade_v1_0_4, upgrade_v3_0_0 } from './upgrades.js'
import { getVariableDefinitions, VariableIds } from './variables.js'

const DEFAULT_PORT = 7000

export const UpgradeScripts = [upgrade_v1_0_4, upgrade_v3_0_0]

/**
 * Companion instance class for Resolume Arena / Avenue.
 *
 * Resolume is controlled over OSC. The module only sends, so the column
 * positions it tracks reflect what Companion last triggered.
 *
 * @extends InstanceBase
 * @author Oliver Herman <oliver@monoxane.com>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 */
export default class ResolumeArenaInstance extends InstanceBase {
	/** Last composition column triggered */
	currentCompCol = 0
	/** Last column triggered per layer, keyed by layer number */
	layerPos = {}
	/** Last column triggered per group, keyed by group number */
	groupPos = {}

	/**
	 * Main initialization function called once the module is OK to start doing things.
	 *
	 * @param {Object} config - the configuration
	 */
	async init(config) {
		this.setActionDefinitions(getActionDefinitions(this))
		this.setFeedbackDefinitions(getFeedbackDefinitions(this))

		const { structure, presets } = getPresetDefinitions()
		this.setPresetDefinitions(structure, presets)

		this.updateVariableDefinitions()
		this.setVariableValues({ [VariableIds.compositionColumn]: this.currentCompCol })

		await this.configUpdated(config)
	}

	/**
	 * Process an updated configuration.
	 *
	 * @param {Object} config - the new configuration
	 */
	async configUpdated(config) {
		this.config = config

		if (!this.config.host) {
			this.updateStatus(InstanceStatus.BadConfig, 'Target IP or hostname is required')
			return
		}
		if (!this.getPort()) {
			this.updateStatus(InstanceStatus.BadConfig, 'Target port must be between 1 and 65535')
			return
		}

		this.updateStatus(InstanceStatus.Ok)
	}

	/**
	 * Clean up the instance before it is destroyed.
	 */
	async destroy() {
		this.log('debug', 'destroy')
	}

	/**
	 * Creates the configuration fields for web config.
	 *
	 * @returns {Array} the config fields
	 */
	getConfigFields() {
		return [
			{
				type: 'static-text',
				id: 'info',
				width: 12,
				label: 'Information',
				value:
					'Enable OSC input in Resolume under Preferences > OSC and make sure the incoming port below matches. ' +
					'This module only sends OSC, so feedbacks and variables reflect the last column triggered from Companion.',
			},
			{
				type: 'textinput',
				id: 'host',
				label: 'Target IP / Hostname',
				tooltip: 'The IP address or hostname of the machine running Resolume',
				width: 8,
				regex: Regex.HOSTNAME,
			},
			{
				type: 'number',
				id: 'port',
				label: 'OSC Input Port',
				tooltip: 'Matches "OSC Input Port" in Resolume preferences (default 7000)',
				width: 4,
				min: 1,
				max: 65535,
				default: DEFAULT_PORT,
				asInteger: true,
			},
		]
	}

	/**
	 * The configured port as a number, or 0 when it is not valid.
	 *
	 * @returns {number}
	 */
	getPort() {
		const port = Math.trunc(Number(this.config?.port ?? DEFAULT_PORT))
		if (!Number.isFinite(port) || port < 1 || port > 65535) return 0
		return port
	}

	/**
	 * Send an OSC message to Resolume.
	 *
	 * @param {string} path - the OSC address
	 * @param {Object} [arg] - optional OSC argument ({ type, value })
	 */
	sendCommand(path, arg) {
		const port = this.getPort()
		if (!path || !this.config?.host || !port) {
			this.log('debug', `Not sending "${path}": host or port not configured`)
			return
		}

		this.log('debug', `Sending ${path}${arg !== undefined ? ` ${arg.value}` : ''}`)
		this.oscSend(this.config.host, port, path, arg !== undefined ? [arg] : [])
	}

	/**
	 * Re-publish the variable definitions for everything being tracked.
	 */
	updateVariableDefinitions() {
		this.setVariableDefinitions(getVariableDefinitions(this))
	}

	/**
	 * Record the last composition column triggered.
	 *
	 * @param {number} column
	 */
	setCompositionColumn(column) {
		this.currentCompCol = column
		this.setVariableValues({ [VariableIds.compositionColumn]: column })
		this.checkFeedbacks('compositionColumn')
	}

	/**
	 * @param {number} layer
	 * @returns {number} the last column triggered on the layer, 0 when none
	 */
	getLayerColumn(layer) {
		return this.layerPos[layer] ?? 0
	}

	/**
	 * Record the last column triggered on a layer.
	 *
	 * @param {number} layer
	 * @param {number} column
	 */
	setLayerColumn(layer, column) {
		const isNew = this.layerPos[layer] === undefined
		this.layerPos[layer] = column
		if (isNew) this.updateVariableDefinitions()
		this.setVariableValues({ [VariableIds.layerColumn(layer)]: column })
		this.checkFeedbacks('layerColumn')
	}

	/**
	 * @param {number} group
	 * @returns {number} the last column triggered on the group, 0 when none
	 */
	getGroupColumn(group) {
		return this.groupPos[group] ?? 0
	}

	/**
	 * Record the last column triggered on a group.
	 *
	 * @param {number} group
	 * @param {number} column
	 */
	setGroupColumn(group, column) {
		const isNew = this.groupPos[group] === undefined
		this.groupPos[group] = column
		if (isNew) this.updateVariableDefinitions()
		this.setVariableValues({ [VariableIds.groupColumn(group)]: column })
		this.checkFeedbacks('groupColumn')
	}
}
