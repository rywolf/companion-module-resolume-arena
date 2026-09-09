/**
 * Variable ids for tracked positions.
 */
export const VariableIds = {
	compositionColumn: 'composition_column',
	layerColumn: (layer) => `layer_${layer}_column`,
	groupColumn: (group) => `group_${group}_column`,
}

/**
 * Build the variable definitions for every position the instance is tracking.
 *
 * @param {import('./index.js').default} self
 */
export function getVariableDefinitions(self) {
	const definitions = {
		[VariableIds.compositionColumn]: { name: 'Last composition column triggered' },
	}

	for (const layer of Object.keys(self.layerPos)) {
		definitions[VariableIds.layerColumn(layer)] = { name: `Layer ${layer}: last column triggered` }
	}
	for (const group of Object.keys(self.groupPos)) {
		definitions[VariableIds.groupColumn(group)] = { name: `Group ${group}: last column triggered` }
	}

	return definitions
}
