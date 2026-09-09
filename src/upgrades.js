/**
 * v1.0.4: the custom OSC action option was renamed from `customCmd` to `customPath`.
 */
export function upgrade_v1_0_4(_context, props) {
	const updatedActions = []

	for (const action of props.actions) {
		if (action.actionId === 'custom' && action.options?.customCmd !== undefined) {
			action.options.customPath = action.options.customCmd
			delete action.options.customCmd
			updatedActions.push(action)
		}
	}

	return {
		updatedConfig: null,
		updatedActions,
		updatedFeedbacks: [],
	}
}

/**
 * v3.0.0:
 * - the port is now stored as a number instead of a string
 * - the "last column" options were given a shared id so presets and actions line up
 */
export function upgrade_v3_0_0(context, props) {
	let updatedConfig = null
	const updatedActions = []

	const config = context.currentConfig
	if (config && typeof config.port === 'string') {
		const port = Number(config.port)
		updatedConfig = { ...config, port: Number.isFinite(port) && port > 0 ? port : 7000 }
	}

	const renames = {
		grpNextCol: { groupNext: 'group', colMaxGroupNext: 'lastColumn' },
		grpPrvCol: { groupPrev: 'group', colMaxGroupPrev: 'lastColumn' },
		compNextCol: { colMaxCompNext: 'lastColumn' },
		compPrvCol: { colMaxCompPrev: 'lastColumn' },
		layNextCol: { layerN: 'layer', colMaxLayerN: 'lastColumn' },
		layPrvCol: { layerP: 'layer', colMaxLayerP: 'lastColumn' },
	}

	for (const action of props.actions) {
		const map = renames[action.actionId]
		if (!map || !action.options) continue

		let changed = false
		for (const [oldId, newId] of Object.entries(map)) {
			if (action.options[oldId] !== undefined) {
				action.options[newId] = action.options[oldId]
				delete action.options[oldId]
				changed = true
			}
		}
		if (changed) updatedActions.push(action)
	}

	return {
		updatedConfig,
		updatedActions,
		updatedFeedbacks: [],
	}
}
