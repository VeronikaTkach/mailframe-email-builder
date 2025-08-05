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
			loading: { ...get().loading, items: true },
			errors: { ...get().errors, items: null }
		})
		try {
			const data = await storageApi.getStorageItems(get().queryParams)
			set({
				items: data,
				currentFolderId: get().queryParams.parentId,
				loading: { ...get().loading, items: false }
			})
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Ошибка загрузки файлов'
			set({
				loading: { ...get().loading, items: false },
				errors: { ...get().errors, items: errorMessage }
			})
		}
	},

	fetchStorageStats: async () => {
		set({
			loading: { ...get().loading, stats: true },
			errors: { ...get().errors, stats: null }
		})
		try {
			const data = await filesApi.getStorageStats()
			set({
				stats: data,
				loading: { ...get().loading, stats: false }
			})
		} catch (error) {
			const errorMessage =
				error instanceof Error ? error.message : 'Ошибка загрузки статистики хранилища'
			set({
				loading: { ...get().loading, stats: false },
				errors: { ...get().errors, stats: errorMessage }
			})
		}
	},

	// Операции с файлами
	uploadFile: async (file: File, folderId?: string | null) => {
		set({
			loading: { ...get().loading, upload: true },
			errors: { ...get().errors, upload: null }
		})
		try {
			await filesApi.uploadFile({
				file,
				folderId: folderId || get().currentFolderId
			})
			await get().fetchStorageItems()
			await get().fetchStorageStats()
			set({ loading: { ...get().loading, upload: false } })
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Ошибка загрузки файла'
			set({
				loading: { ...get().loading, upload: false },
				errors: { ...get().errors, upload: errorMessage }
			})
		}
	},

	renameFile: async (fileId: string, name: string) => {
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
		})
		try {
			const payload: UpdateFilePayload = { name }
			await filesApi.renameFile(fileId, payload)
			await get().fetchStorageItems()
			set({ loading: { ...get().loading, operation: false } })
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Ошибка переименования файла'
			set({
				loading: { ...get().loading, operation: false },
				errors: { ...get().errors, operation: errorMessage }
			})
		}
	},

	moveFile: async (fileId: string, folderId: string | null) => {
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
		})
		try {
			const payload: MoveFilePayload = { folderId }
			await filesApi.moveFile(fileId, payload)
			await get().fetchStorageItems()
			await get().fetchFolderTree() // Обновляем дерево папок
			set({ loading: { ...get().loading, operation: false } })
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Ошибка перемещения файла'
			set({
				loading: { ...get().loading, operation: false },
				errors: { ...get().errors, operation: errorMessage }
			})
		}
	},

	deleteFile: async (fileId: string) => {
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
		})
		try {
			await filesApi.deleteFile(fileId)
			await get().fetchStorageItems()
			await get().fetchStorageStats()
			set({ loading: { ...get().loading, operation: false } })
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Ошибка удаления файла'
			set({
				loading: { ...get().loading, operation: false },
				errors: { ...get().errors, operation: errorMessage }
			})
		}
	},

	toggleFavorite: async (fileId: string, isFavorite: boolean) => {
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
		})
		try {
			const payload: ToggleFavoritePayload = { isFavorite }
			await filesApi.toggleFavorite(fileId, payload)
			await get().fetchStorageItems()
			set({ loading: { ...get().loading, operation: false } })
		} catch (error) {
			const errorMessage =
				error instanceof Error ? error.message : 'Ошибка изменения статуса избранного'
			set({
				loading: { ...get().loading, operation: false },
				errors: { ...get().errors, operation: errorMessage }
			})
		}
	}
})
