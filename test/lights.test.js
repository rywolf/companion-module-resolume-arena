import { test, beforeEach, afterEach, mock } from 'node:test'
import assert from 'node:assert/strict'
import { Lights, MAX_STROBE_RATE } from '../src/lights.js'
import { getLightPresets } from '../src/presets.js'
import { updateActions } from '../src/actions.js'

let sent, lights
const levels = () => sent.map((s) => s.value)

beforeEach(() => {
	mock.timers.enable({ apis: ['setInterval'] })
	sent = []
	lights = new Lights((path, arg) => sent.push({ path, ...arg }))
})
afterEach(() => {
	lights.stopAll()
	mock.timers.reset()
})

test('brightness sends layer opacity as a clamped 0-1 float', () => {
	lights.setBrightness(3, 25)
	lights.setBrightness(3, 150)
	lights.setBrightness(3, -5)
	assert.deepEqual(sent[0], { path: '/composition/layers/3/video/opacity', type: 'f', value: 0.25 })
	assert.deepEqual(levels(), [0.25, 1, 0])
})

test('restore returns to the last brightness, or full if none was set', () => {
	lights.setBrightness(1, 50)
	lights.blackout(1)
	lights.restore(1)
	lights.restore(2)
	assert.deepEqual(levels(), [0.5, 0, 0.5, 1])
})

test('brightness and strobe stay dark during blackout', () => {
	lights.blackout(1)
	lights.setBrightness(1, 75)
	assert.equal(lights.startStrobe(1, 2), false)
	mock.timers.tick(2000)
	lights.restore(1)
	assert.deepEqual(levels(), [0, 0.75])
})

test('strobe alternates between dark and the current brightness', () => {
	lights.setBrightness(1, 50)
	lights.startStrobe(1, 2)
	mock.timers.tick(1000)
	assert.deepEqual(levels(), [0.5, 0, 0.5, 0, 0.5])
})

test('strobe rate is capped, and an invalid rate is refused', () => {
	lights.startStrobe(1, 50)
	mock.timers.tick(1000)
	assert.equal(levels().filter((v) => v === 0).length, MAX_STROBE_RATE)
	lights.stopStrobe(1)
	assert.equal(lights.startStrobe(1, 0), false)
	assert.equal(lights.startStrobe(1, NaN), false)
})

test('repeated strobe presses at the same rate cannot exceed the cap', () => {
	for (let i = 0; i < 10; i++) {
		lights.startStrobe(1, 4)
		mock.timers.tick(100)
	}
	assert.ok(levels().filter((v) => v === 0).length <= MAX_STROBE_RATE)
})

test('blackout ends a strobe and stays dark', () => {
	lights.startStrobe(1, 4)
	mock.timers.tick(250)
	lights.blackout(1)
	mock.timers.tick(2000)
	assert.deepEqual(levels(), [0, 1, 0])
})

test('stopping a strobe leaves the lights on; stopping with none running does nothing', () => {
	lights.stopStrobe(1)
	assert.equal(sent.length, 0)
	lights.startStrobe(1, 1)
	lights.startStrobe(2, 1)
	lights.stopAll()
	const count = sent.length
	assert.deepEqual(levels().slice(-2), [1, 1])
	mock.timers.tick(5000)
	assert.equal(sent.length, count)
})

test('every preset uses a real action, its real options and the chosen layer', () => {
	let actions
	updateActions.call({ setActionDefinitions: (defs) => (actions = defs), lights })
	const presets = Object.values(getLightPresets(7))
	assert.equal(presets.length, 16)
	for (const preset of presets) {
		for (const { actionId, options } of preset.steps[0].down) {
			assert.ok(actions[actionId], actionId)
			assert.deepEqual(Object.keys(options).sort(), actions[actionId].options.map((o) => o.id).sort())
			assert.equal(options.layer, 7)
		}
	}
})
