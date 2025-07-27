import { createStoreContext } from '../lib/createStoreContext'

import { createCanvasSettingsStore } from './CanvasSettingsStore'

export const { Provider: CanvasSettingsProvider, useStore: useCanvasSettings } =
	createStoreContext(createCanvasSettingsStore)
export { createStoreContext }
