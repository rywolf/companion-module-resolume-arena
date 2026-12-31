/** Fastest strobe allowed, in flashes per second. Faster flashing can trigger seizures. */
export const MAX_STROBE_RATE = 4

/**
 * Tracks and controls the brightness of layers that drive lights.
 */
export class Lights {
	/**
	 * @param {Function} send - called with an OSC path and argument
	 */
	constructor(send) {
		this.send = send
		this.layers = new Map()
	}

	getLayer(layer) {
		if (!this.layers.has(layer)) {
			this.layers.set(layer, { level: 1, blackedOut: false, strobe: null })
		}
		return this.layers.get(layer)
	}

	sendLevel(layer, value) {
		this.send(`/composition/layers/${layer}/video/opacity`, { type: 'f', value })
	}

	/** Set the brightness in percent. During a blackout it is only remembered, for the restore. */
	setBrightness(layer, percent) {
		const state = this.getLayer(layer)
		state.level = Math.min(Math.max(percent, 0), 100) / 100
		if (!state.blackedOut) this.sendLevel(layer, state.level)
	}

	blackout(layer) {
		const state = this.getLayer(layer)
		this.clearStrobe(state)
		state.blackedOut = true
		this.sendLevel(layer, 0)
	}

	restore(layer) {
		const state = this.getLayer(layer)
		this.clearStrobe(state)
		state.blackedOut = false
		this.sendLevel(layer, state.level)
	}

	/**
	 * Flash the layer until stopped.
	 *
	 * @returns {boolean} false if refused, because of a blackout or an invalid rate
	 */
	startStrobe(layer, rate) {
		const state = this.getLayer(layer)
		if (state.blackedOut || !(rate > 0)) return false

		const cappedRate = Math.min(rate, MAX_STROBE_RATE)
		// Restarting on every press would let rapid presses disturb the flash timing
		if (state.strobe?.rate === cappedRate) return true

		const lit = state.strobe?.lit ?? true
		this.clearStrobe(state)
		const strobe = { rate: cappedRate, lit }
		strobe.timer = setInterval(() => {
			strobe.lit = !strobe.lit
			this.sendLevel(layer, strobe.lit ? state.level : 0)
		}, 500 / cappedRate)
		state.strobe = strobe
		return true
	}

	/** Stop flashing and leave the layer lit at its current brightness. */
	stopStrobe(layer) {
		const state = this.getLayer(layer)
		if (!state.strobe) return
		this.clearStrobe(state)
		this.sendLevel(layer, state.level)
	}

	stopAll() {
		for (const layer of this.layers.keys()) this.stopStrobe(layer)
	}

	clearStrobe(state) {
		if (state.strobe) clearInterval(state.strobe.timer)
		state.strobe = null
	}
}
