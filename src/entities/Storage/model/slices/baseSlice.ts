import type { StorageFile, StorageItems, StorageStats } from '../../api'
import type { StorageStateCreator } from '../types'

/**
 * Базовый слайс стора хранилища
 * Содержит основное состояние и методы для получения данных
 */
export const createBaseSlice: StorageStateCreator = () => {
	// Начальное состояние
	const initialState = {
		// Состояние данных
		items: {
			files: [],
			folders: [],
			meta: {
				totalFiles: 0,
				path: [],
				parentId: null,
				page: 1,
				limit: 20,
				totalPages: 1
			}
		} as StorageItems,
		folderTree: [] as [],
		currentFolderId: null,
		stats: null as StorageStats | null,
		trashedFiles: {
			items: [] as StorageFile[],
			meta: {
				total: 0,
				page: 1,
				limit: 20,
				totalPages: 1
			}
		},

		// Параметры запроса
		queryParams: {
			parentId: null,
			search: '',
			sortBy: 'createdAt' as const,
			sortOrder: 'desc' as const,
			page: 1,
			limit: 20
		},

		// Состояния загрузки и ошибки
		loading: {
			items: false,
			folderTree: false,
			stats: false,
			trashedFiles: false,
			upload: false,
			operation: false
		},

		errors: {
			items: null,
			folderTree: null,
			stats: null,
			trashedFiles: null,
			upload: null,
			operation: null
		},

		// Выбранные элементы
		selectedItems: {
			files: [] as string[],
			folders: [] as string[]
		}
	}

	return initialState
}
