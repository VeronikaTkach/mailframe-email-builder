import type { MoveFolderPayload, UpdateFolderPayload } from '../../api'
import { foldersApi } from '../../api'
import type { StorageStateCreator } from '../types'

/**
 * Слайс для операций с папками
 */
export const createFoldersSlice: StorageStateCreator = (set, get) => ({
	fetchFolderTree: async () => {
		set({
			loading: { ...get().loading, folderTree: true },
			errors: { ...get().errors, folderTree: null }
		})
		try {
			const data = await foldersApi.getFoldersTree()
			set({
				folderTree: data,
				loading: { ...get().loading, folderTree: false }
			})
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Ошибка загрузки дерева папок'
			set({
				loading: { ...get().loading, folderTree: false },
				errors: { ...get().errors, folderTree: errorMessage }
			})
		}
	},

	// Операции с папками
	createFolder: async (name: string, parentId?: string | null) => {
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
		})
		try {
			await foldersApi.createFolder({
				name,
				parentId: parentId === null ? undefined : parentId
			})
			await get().fetchStorageItems()
			await get().fetchFolderTree()
			set({ loading: { ...get().loading, operation: false } })
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Ошибка создания папки'
			set({
				loading: { ...get().loading, operation: false },
				errors: { ...get().errors, operation: errorMessage }
			})
		}
	},

	renameFolder: async (folderId: string, name: string) => {
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
		})
		try {
			const payload: UpdateFolderPayload = { name }
			await foldersApi.renameFolder(folderId, payload)
			await get().fetchStorageItems()
			await get().fetchFolderTree()
			set({ loading: { ...get().loading, operation: false } })
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Ошибка переименования папки'
			set({
				loading: { ...get().loading, operation: false },
				errors: { ...get().errors, operation: errorMessage }
			})
		}
	},

	moveFolder: async (folderId: string, newParentId: string | null) => {
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
		})
		try {
			const payload: MoveFolderPayload = { newParentId }
			await foldersApi.moveFolder(folderId, payload)
			await get().fetchStorageItems()
			await get().fetchFolderTree()
			set({ loading: { ...get().loading, operation: false } })
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Ошибка перемещения папки'
			set({
				loading: { ...get().loading, operation: false },
				errors: { ...get().errors, operation: errorMessage }
			})
		}
	},

	deleteFolder: async (folderId: string) => {
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
		})
		try {
			await foldersApi.deleteFolder(folderId)
			await get().fetchStorageItems()
			await get().fetchFolderTree()
			await get().fetchStorageStats()
			set({ loading: { ...get().loading, operation: false } })
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Ошибка удаления папки'
			set({
				loading: { ...get().loading, operation: false },
				errors: { ...get().errors, operation: errorMessage }
			})
		}
	}
})
