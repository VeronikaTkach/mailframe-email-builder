import { filesApi, foldersApi } from '../../api'
import type { StorageStateCreator } from '../types'

/**
 * Слайс для множественного выбора элементов
 */
export const createSelectionSlice: StorageStateCreator = (set, get) => ({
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
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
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
		} catch (error) {
			const errorMessage =
				error instanceof Error ? error.message : 'Ошибка при удалении выбранных элементов'
			set({
				errors: { ...get().errors, operation: errorMessage }
			})
		} finally {
			set({ loading: { ...get().loading, operation: false } })
		}
	},

	moveSelectedItems: async (targetFolderId: string | null) => {
		const { selectedItems } = get()
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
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
		} catch (error) {
			const errorMessage =
				error instanceof Error ? error.message : 'Ошибка при перемещении выбранных элементов'
			set({
				errors: { ...get().errors, operation: errorMessage }
			})
		} finally {
			set({ loading: { ...get().loading, operation: false } })
		}
	},

	toggleFavoriteForSelectedFiles: async (isFavorite: boolean) => {
		const { selectedItems } = get()
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
		})

		try {
			// Изменяем статус избранного для выбранных файлов
			for (const fileId of selectedItems.files) {
				await filesApi.toggleFavorite(fileId, { isFavorite })
			}

			// Очищаем выбор и обновляем список
			set({ selectedItems: { files: [], folders: [] } })
			await get().fetchStorageItems()
		} catch (error) {
			const errorMessage =
				error instanceof Error ? error.message : 'Ошибка при изменении статуса избранного'
			set({
				errors: { ...get().errors, operation: errorMessage }
			})
		} finally {
			set({ loading: { ...get().loading, operation: false } })
		}
	}
})
