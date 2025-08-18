import type { TVariableMapping } from './types'
import { useVariablesStore } from './useVariablesStore'
import { isValidToken } from './utils'

/** Хук, возвращающий вычислённый variableMapping на основе items из стора */
export const useVariableMapping = (): TVariableMapping => {
	const items = useVariablesStore(s => s.items)
	const mapping: TVariableMapping = {}
	items.forEach(i => {
		if (i.token && isValidToken(i.token) && i.field?.value) {
			mapping[i.token] = {
				fieldKey: i.field.value,
				default: i.defaultValue || '',
				required: !!i.required
			}
		}
	})
	return mapping
}
