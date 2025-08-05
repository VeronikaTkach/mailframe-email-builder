import type { RestoreFilePayload } from '../../api'
import { trashApi } from '../../api'
import type { StorageStateCreator } from '../types'

/**
 * Слайс для операций с корзиной
 */
export const createTrashSlice: StorageStateCreator = (set, get) => ({
	fetchTrashedFiles: async () => {
		set({
			loading: { ...get().loading, trashedFiles: true },
			errors: { ...get().errors, trashedFiles: null }
		})
		try {
			const params = {
				...get().queryParams,
				parentId: null
			}
			const data = await trashApi.getTrashedFiles(params)
			set({
				trashedFiles: {
					items: data.data,
					meta: data.meta
				},
				loading: { ...get().loading, trashedFiles: false }
			})
		} catch (error) {
			const errorMessage =
				error instanceof Error ? error.message : 'Ошибка загрузки файлов из корзины'
			set({
				loading: { ...get().loading, trashedFiles: false },
				errors: { ...get().errors, trashedFiles: errorMessage }
			})
		}
	},

	// Операции с корзиной
	restoreFile: async (fileId: string, payload: RestoreFilePayload) => {
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
		})
		try {
			await trashApi.restoreFile(fileId, payload)
			await get().fetchTrashedFiles()
			await get().fetchStorageStats()
			set({ loading: { ...get().loading, operation: false } })
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Ошибка восстановления файла'
			set({
				loading: { ...get().loading, operation: false },
				errors: { ...get().errors, operation: errorMessage }
			})
		}
	},

	permanentDeleteFile: async (fileId: string) => {
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
		})
		try {
			await trashApi.permanentDeleteFile(fileId)
			await get().fetchTrashedFiles()
			await get().fetchStorageStats()
			set({ loading: { ...get().loading, operation: false } })
		} catch (error) {
			const errorMessage =
				error instanceof Error ? error.message : 'Ошибка окончательного удаления файла'
			set({
				loading: { ...get().loading, operation: false },
				errors: { ...get().errors, operation: errorMessage }
			})
		}
	},

	emptyTrash: async () => {
		set({
			loading: { ...get().loading, operation: true },
			errors: { ...get().errors, operation: null }
		})
		try {
			await trashApi.emptyTrash()
			await get().fetchTrashedFiles()
			await get().fetchStorageStats()
			set({ loading: { ...get().loading, operation: false } })
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Ошибка очистки корзины'
			set({
				loading: { ...get().loading, operation: false },
				errors: { ...get().errors, operation: errorMessage }
			})
		}
	}
})
