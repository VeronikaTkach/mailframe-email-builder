import { create } from 'zustand'

import { createStoreContext } from '@/shared/lib'

import type {
	FolderTree,
	GetStorageItemsParams,
	RestoreFilePayload,
	StorageFile,
	StorageItems,
	StorageStats
} from '../api'

import {
	createBaseSlice,
	createFilesSlice,
	createFoldersSlice,
	createNavigationSlice,
	createSelectionSlice,
	createTrashSlice
} from './slices'

export interface StorageState {
	// Состояние данных
	items: StorageItems
	folderTree: FolderTree[]
	currentFolderId: string | null
	stats: StorageStats | null
	trashedFiles: {
		items: StorageFile[]
		meta: {
			total: number
			page: number
			limit: number
			totalPages: number
		}
	}

	// Параметры запроса
	queryParams: GetStorageItemsParams

	// Состояния загрузки и ошибки
	loading: {
		items: boolean
		folderTree: boolean
		stats: boolean
		trashedFiles: boolean
		upload: boolean
		operation: boolean
	}
	errors: {
		items: string | null
		folderTree: string | null
		stats: string | null
		trashedFiles: string | null
		upload: string | null
		operation: string | null
	}

	// Выбранные элементы
	selectedItems: {
		files: string[]
		folders: string[]
	}

	// Методы для работы с API
	fetchStorageItems: () => Promise<void>
	fetchFolderTree: () => Promise<void>
	fetchStorageStats: () => Promise<void>
	fetchTrashedFiles: () => Promise<void>

	// Операции с файлами
	uploadFile: (file: File, folderId?: string | null) => Promise<void>
	renameFile: (fileId: string, name: string) => Promise<void>
	moveFile: (fileId: string, folderId: string | null) => Promise<void>
	deleteFile: (fileId: string) => Promise<void>
	toggleFavorite: (fileId: string, isFavorite: boolean) => Promise<void>

	// Операции с папками
	createFolder: (name: string, parentId?: string | null) => Promise<void>
	renameFolder: (folderId: string, name: string) => Promise<void>
	moveFolder: (folderId: string, newParentId: string | null) => Promise<void>
	deleteFolder: (folderId: string) => Promise<void>

	// Операции с корзиной
	restoreFile: (fileId: string, payload: RestoreFilePayload) => Promise<void>
	permanentDeleteFile: (fileId: string) => Promise<void>
	emptyTrash: () => Promise<void>

	// Навигация и фильтрация
	setCurrentFolder: (folderId: string | null) => void
	navigateUp: () => void
	setSearchQuery: (query: string) => void
	setSortParams: (sortBy: 'name' | 'createdAt' | 'size', sortOrder: 'asc' | 'desc') => void
	toggleFavoritesOnly: () => void
	setPage: (page: number) => void

	// Множественный выбор
	selectFile: (fileId: string) => void
	selectFolder: (folderId: string) => void
	clearSelection: () => void
	deleteSelectedItems: () => Promise<void>
	moveSelectedItems: (targetFolderId: string | null) => Promise<void>
	toggleFavoriteForSelectedFiles: (isFavorite: boolean) => Promise<void>
}

const createStorageStore = () => {
	return create<StorageState>((set, get) => {
		return {
			...createBaseSlice(set, get),
			...createFilesSlice(set, get),
			...createFoldersSlice(set, get),
			...createTrashSlice(set, get),
			...createNavigationSlice(set, get),
			...createSelectionSlice(set, get)
		} as StorageState
	})
}

export const { Provider: StorageProvider, useStore: useStorageStore } =
	createStoreContext(createStorageStore)
