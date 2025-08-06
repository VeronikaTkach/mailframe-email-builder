import { handleApiError } from '@/shared/api'

import type {
	MoveFilePayload,
	StorageItems,
	ToggleFavoritePayload,
	UpdateFilePayload
} from '../../api'
import { filesApi, storageApi } from '../../api'
import type { StorageStateCreator } from '../types'

/**
 * Слайс для операций с файлами
 */
export const createFilesSlice: StorageStateCreator = (set, get) => ({
	// Методы для работы с API
	fetchStorageItems: async () => {
		set({
			loading: { ...get().loading, items: true }
		})
		try {
			const data = await storageApi.getStorageItems(get().queryParams)
			set({
				items: data,
				currentFolderId: get().queryParams.parentId,
				loading: { ...get().loading, items: false }
			})
			return { success: true }
		} catch (error) {
			const errorResponse = handleApiError(error)
			set({
				loading: { ...get().loading, items: false }
			})
			return {
				success: false,
				error: errorResponse.message
			}
		}
	},

	fetchStorageStats: async () => {
		set({
			loading: { ...get().loading, stats: true }
		})
		try {
			const data = await filesApi.getStorageStats()
			set({
				stats: data,
				loading: { ...get().loading, stats: false }
			})
			return { success: true }
		} catch (error) {
			const errorResponse = handleApiError(error)
			set({
				loading: { ...get().loading, stats: false }
			})
			return {
				success: false,
				error: errorResponse.message
			}
		}
	},

	// Операции с файлами
	uploadFile: async (file: File, folderId?: string | null) => {
		set({
			loading: { ...get().loading, upload: true }
		})
		try {
			await filesApi.uploadFile({
				file,
				folderId: folderId || get().currentFolderId
			})
			set({ loading: { ...get().loading, upload: false } })
			return { success: true }
		} catch (error) {
			const errorResponse = handleApiError(error)
			set({
				loading: { ...get().loading, upload: false }
			})
			return {
				success: false,
				error: errorResponse.message
			}
		}
	},

	renameFile: async (fileId: string, name: string) => {
		set({
			loading: { ...get().loading, operation: true }
		})
		try {
			const payload: UpdateFilePayload = { name }
			await filesApi.renameFile(fileId, payload)
			const activeView = get().activeView
			if (activeView === 'files') {
				await get().fetchStorageItems()
			} else {
				const currentParams = get().queryParams
				const response = await filesApi.getFiles(currentParams)
				const itemsData: StorageItems = {
					files: response.data,
					folders: [],
					meta: {
						totalFiles: response.meta.total,
						path: [{ id: null, name: 'Root' }],
						parentId: null,
						page: response.meta.page,
						limit: response.meta.limit,
						totalPages: response.meta.totalPages
					}
				}
				set({ items: itemsData })
			}
			set({ loading: { ...get().loading, operation: false } })
			return { success: true }
		} catch (error) {
			const errorResponse = handleApiError(error)
			set({
				loading: { ...get().loading, operation: false }
			})
			return {
				success: false,
				error: errorResponse.message
			}
		}
	},

	moveFile: async (fileId: string, folderId: string | null) => {
		set({
			loading: { ...get().loading, operation: true }
		})
		try {
			const payload: MoveFilePayload = { folderId }
			await filesApi.moveFile(fileId, payload)
			const activeView = get().activeView
			if (activeView === 'files') {
				await get().fetchStorageItems()
			} else {
				const currentParams = get().queryParams
				const response = await filesApi.getFiles(currentParams)
				const itemsData: StorageItems = {
					files: response.data,
					folders: [],
					meta: {
						totalFiles: response.meta.total,
						path: [{ id: null, name: 'Root' }],
						parentId: null,
						page: response.meta.page,
						limit: response.meta.limit,
						totalPages: response.meta.totalPages
					}
				}
				set({ items: itemsData })
			}
			set({ loading: { ...get().loading, operation: false } })
			return { success: true }
		} catch (error) {
			const errorResponse = handleApiError(error)
			set({
				loading: { ...get().loading, operation: false }
			})
			return {
				success: false,
				error: errorResponse.message
			}
		}
	},

	deleteFile: async (fileId: string) => {
		set({
			loading: { ...get().loading, operation: true }
		})
		try {
			await filesApi.deleteFile(fileId)
			const activeView = get().activeView
			if (activeView === 'files') {
				await get().fetchStorageItems()
			} else {
				const currentParams = get().queryParams
				const response = await filesApi.getFiles(currentParams)
				const itemsData: StorageItems = {
					files: response.data,
					folders: [],
					meta: {
						totalFiles: response.meta.total,
						path: [{ id: null, name: 'Root' }],
						parentId: null,
						page: response.meta.page,
						limit: response.meta.limit,
						totalPages: response.meta.totalPages
					}
				}
				set({ items: itemsData })
			}
			await get().fetchStorageStats()
			set({ loading: { ...get().loading, operation: false } })
			return { success: true }
		} catch (error) {
			const errorResponse = handleApiError(error)
			set({
				loading: { ...get().loading, operation: false }
			})
			return {
				success: false,
				error: errorResponse.message
			}
		}
	},

	toggleFavorite: async (fileId: string, isFavorite: boolean) => {
		set({
			loading: { ...get().loading, operation: true }
		})
		try {
			const payload: ToggleFavoritePayload = { isFavorite }
			await filesApi.toggleFavorite(fileId, payload)
			const activeView = get().activeView
			if (activeView === 'files') {
				await get().fetchStorageItems()
			} else {
				const currentParams = get().queryParams
				const response = await filesApi.getFiles(currentParams)
				const itemsData: StorageItems = {
					files: response.data,
					folders: [],
					meta: {
						totalFiles: response.meta.total,
						path: [{ id: null, name: 'Root' }],
						parentId: null,
						page: response.meta.page,
						limit: response.meta.limit,
						totalPages: response.meta.totalPages
					}
				}
				set({ items: itemsData })
			}
			set({ loading: { ...get().loading, operation: false } })
			return { success: true }
		} catch (error) {
			const errorResponse = handleApiError(error)
			set({
				loading: { ...get().loading, operation: false }
			})
			return {
				success: false,
				error: errorResponse.message
			}
		}
	}
})
