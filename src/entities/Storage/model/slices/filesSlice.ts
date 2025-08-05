import { handleApiError } from '@/shared/api'

import type { MoveFilePayload, ToggleFavoritePayload, UpdateFilePayload } from '../../api'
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
			await get().fetchStorageItems()
			await get().fetchStorageStats()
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
			await get().fetchStorageItems()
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
			await get().fetchStorageItems()
			await get().fetchFolderTree() // Обновляем дерево папок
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
			await get().fetchStorageItems()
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
			await get().fetchStorageItems()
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
