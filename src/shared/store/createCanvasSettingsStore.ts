import { createStoreContext } from '../utils/createStoreContext';
import { createCanvasSettingsStore } from './CanvasSettingsStore';

export const { Provider: CanvasSettingsProvider, useStore: useCanvasSettings } =
  createStoreContext(createCanvasSettingsStore);
export { createStoreContext };
