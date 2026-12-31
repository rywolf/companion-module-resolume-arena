import { InstanceBase, Regex, runEntrypoint } from '@companion-module/base'
import { updateActions } from './actions.js'
import { Lights } from './lights.js'
import { getLightPresets } from './presets.js'
import { upgrade_v1_0_4 } from './upgrades.js'

/**
 * Companion instance class for Resolume Arena.
 *
 * @extends InstanceBase
 * @author Oliver Herman <oliver@monoxane.com>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 */
class ResolumeArenaInstance extends InstanceBase {
	/**
	 * Create an instance of a Resolume Arena module.
	 *
	 * @param {Object} internal - Companion internals
	 */
	constructor(internal) {
		super(internal)

		this.updateActions = updateActions.bind(this)
		this.lights = new Lights((path, arg) => this.sendCommand(path, arg))
	}

	/**
	 * Process an updated configuration array.
	 *
	 * @param {Object} config - the new configuration
	 * @access public
	 */
	async configUpdated(config) {
		// Before the target changes, so the old one isn't left dark mid-flash
		this.lights.stopAll()
		this.config = config
		this.updatePresets()
	}

	/**
	 * Clean up the instance before it is destroyed.
	 *
	 * @access public
	 */
	async destroy() {
		this.lights.stopAll()
		this.log('debug', 'destroy', this.id)
	}

	/**
	 * Creates the configuration fields for web config.
	 *
	 * @returns {Array} the config fields
	 * @access public
	 */
	getConfigFields() {
		return [
			{
				type: 'textinput',
				id: 'host',
				label: 'Target IP',
				tooltip: 'The IP of Resolume',
				width: 6,
				regex: Regex.IP,
			},
			{
				type: 'textinput',
				id: 'port',
				label: 'Target Port',
				width: 4,
				default: '7000',
				regex: Regex.PORT,
			},
			{
				type: 'number',
				id: 'lightsLayer',
				label: 'Lights Layer',
				tooltip: 'The layer that drives your lights, used by the ready-made Lights buttons',
				width: 4,
				min: 1,
				max: 100,
				default: 1,
			},
		]
	}

	/**
	 * Main initialization function called once the module
	 * is OK to start doing things.
	 *
	 * @param {Object} config - the configuration
	 * @access public
	 */
	async init(config) {
		this.config = config
		this.groupPos = []
		this.currentCompCol = 0
		this.layerPos = []

		this.updateActions()
		this.updatePresets()

		this.updateStatus('ok')
	}

	/**
	 * Publish the ready-made buttons.
	 *
	 * @access protected
	 */
	updatePresets() {
		this.setPresetDefinitions(getLightPresets(this.config.lightsLayer ?? 1))
	}

	/**
	 * Send an OSC command
	 *
	 * @param {string} cmd - the command
	 * @param {Object} arg - extra arguments
	 * @access protected
	 */
	sendCommand(cmd, arg) {
		if (cmd && this.config.host !== undefined && this.config.port !== undefined) {
			this.log('debug', `Sending command: ${cmd} ${arg?.value}`)
			this.oscSend(this.config.host, this.config.port, cmd, [arg])
		} else {
			this.log('debug', `Host, port, or command not defined: ${cmd}`)
		}
	}
}

runEntrypoint(ResolumeArenaInstance, [upgrade_v1_0_4])
