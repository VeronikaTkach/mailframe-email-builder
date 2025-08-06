import { handleApiError } from '@/shared/api'

import { filesApi, foldersApi } from '../../api'
import type { StorageStateCreator } from '../types'

/**
 * Слайс для множественного выбора элементов
 */
export const createSelectionSlice: StorageStateCreator = (set, get) => ({
	// Методы для управления режимом массового выбора
	setBulkMode: (enabled: boolean) => {
		set({ isBulkMode: enabled })
		// При выключении режима массового выбора очищаем выбранные элементы
		if (!enabled) {
			get().clearSelection()
		}
	},
	toggleBulkMode: () => {
		const currentMode = get().isBulkMode
		get().setBulkMode(!currentMode)
	},

	// Множественный выбор
	selectFile: (fileId: string) => {
		set(state => {
			const isSelected = state.selectedItems.files.includes(fileId)
			return {
				selectedItems: {
					...state.selectedItems,
					files: isSelected
						? state.selectedItems.files.filter(id => id !== fileId)
						: [...state.selectedItems.files, fileId]
				}
			}
		})
	},

	selectFolder: (folderId: string) => {
		set(state => {
			const isSelected = state.selectedItems.folders.includes(folderId)
			return {
				selectedItems: {
					...state.selectedItems,
					folders: isSelected
						? state.selectedItems.folders.filter(id => id !== folderId)
						: [...state.selectedItems.folders, folderId]
				}
			}
		})
	},

	clearSelection: () => {
		set({ selectedItems: { files: [], folders: [] } })
	},

	deleteSelectedItems: async () => {
		const { selectedItems } = get()
		set({
			loading: { ...get().loading, operation: true }
		})

		try {
			// Последовательно удаляем каждый выбранный файл
			for (const fileId of selectedItems.files) {
				await filesApi.deleteFile(fileId)
			}

			// Последовательно удаляем каждую выбранную папку
			for (const folderId of selectedItems.folders) {
				await foldersApi.deleteFolder(folderId)
			}

			// Очищаем выбор и обновляем список
			set({ selectedItems: { files: [], folders: [] } })
			await get().fetchStorageItems()
			await get().fetchFolderTree()
			await get().fetchStorageStats()
			return { success: true }
		} catch (error) {
			const errorResponse = handleApiError(error)
			return {
				success: false,
				error: errorResponse.message
			}
		} finally {
			set({ loading: { ...get().loading, operation: false } })
		}
	},

	moveSelectedItems: async (targetFolderId: string | null) => {
		const { selectedItems } = get()
		set({
			loading: { ...get().loading, operation: true }
		})

		try {
			// Перемещаем файлы
			for (const fileId of selectedItems.files) {
				await filesApi.moveFile(fileId, { folderId: targetFolderId })
			}

			// Перемещаем папки
			for (const folderId of selectedItems.folders) {
				await foldersApi.moveFolder(folderId, { newParentId: targetFolderId })
			}

			// Очищаем выбор и обновляем список
			set({ selectedItems: { files: [], folders: [] } })
			await get().fetchStorageItems()
			await get().fetchFolderTree()
			return { success: true }
		} catch (error) {
			const errorResponse = handleApiError(error)
			return {
				success: false,
				error: errorResponse.message
			}
		} finally {
			set({ loading: { ...get().loading, operation: false } })
		}
	},

	toggleFavoriteForSelectedFiles: async (isFavorite: boolean) => {
		const { selectedItems } = get()
		set({
			loading: { ...get().loading, operation: true }
		})

		try {
			// Изменяем статус избранного для выбранных файлов
			for (const fileId of selectedItems.files) {
				await filesApi.toggleFavorite(fileId, { isFavorite })
			}

			// Очищаем выбор и обновляем список
			set({ selectedItems: { files: [], folders: [] } })
			await get().fetchStorageItems()
			return { success: true }
		} catch (error) {
			const errorResponse = handleApiError(error)
			return {
				success: false,
				error: errorResponse.message
			}
		} finally {
			set({ loading: { ...get().loading, operation: false } })
		}
	}
})
