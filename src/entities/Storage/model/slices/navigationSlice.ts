import type { StorageStateCreator } from '../types'

/**
 * Слайс для навигации и фильтрации
 */
export const createNavigationSlice: StorageStateCreator = (set, get) => ({
	// Навигация и фильтрация
	setCurrentFolder: (folderId: string | null) => {
		set(state => ({
			queryParams: { ...state.queryParams, parentId: folderId, page: 1 }
		}))
		get().fetchStorageItems()
	},

	navigateUp: () => {
		const { items } = get()
		if (items.meta.path.length > 1) {
			const parentIndex = items.meta.path.length - 2
			const parentId = items.meta.path[parentIndex].id
			get().setCurrentFolder(parentId)
		} else {
			get().setCurrentFolder(null)
		}
	},

	setSearchQuery: (query: string) => {
		set(state => ({
			queryParams: { ...state.queryParams, search: query, page: 1 }
		}))
		get().fetchStorageItems()
	},

	setSortParams: (sortBy: 'name' | 'createdAt' | 'size', sortOrder: 'asc' | 'desc') => {
		set(state => ({
			queryParams: { ...state.queryParams, sortBy, sortOrder }
		}))
		get().fetchStorageItems()
	},

	toggleFavoritesOnly: () => {
		set(state => ({
			queryParams: {
				...state.queryParams,
				onlyFavorites: !state.queryParams.onlyFavorites,
				page: 1
			}
		}))
		get().fetchStorageItems()
	},

	setPage: (page: number) => {
		set(state => ({
			queryParams: { ...state.queryParams, page }
		}))
		get().fetchStorageItems()
	}
})
