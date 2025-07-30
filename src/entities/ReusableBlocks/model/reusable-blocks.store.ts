import { create } from 'zustand'

import { createStoreContext } from '@/shared/lib'

import type {
	BlockContentDto,
	BlockResponseDto,
	CreateBlockDto,
	GetBlocksParams,
	UpdateBlockDto
} from '../api'
import {
	createBlock,
	deleteBlock,
	getBlockContent,
	getBlocks,
	toggleFavorite,
	updateBlock
} from '../api'

export interface ReusableBlocksState {
	// Данные
	favoriteBlocks: BlockResponseDto[]
	userBlocks: BlockResponseDto[]
	systemBlocks: BlockResponseDto[]
	stats: {
		totalFavorites: number
		totalUserBlocks: number
		totalSystemBlocks: number
	}
	currentBlockContent: BlockContentDto | null

	// Состояния
	isLoading: boolean
	error: string | null

	// Действия
	fetchBlocks: (params?: GetBlocksParams) => Promise<void>
	fetchBlockContent: (id: string) => Promise<void>
	addBlock: (data: CreateBlockDto) => Promise<void>
	editBlock: (id: string, data: UpdateBlockDto) => Promise<void>
	removeBlock: (id: string) => Promise<void>
	toggleFavoriteBlock: (id: string) => Promise<void>
}

const createReusableBlocksStore = () =>
	create<ReusableBlocksState>((set, get) => ({
		// Данные
		favoriteBlocks: [],
		userBlocks: [],
		systemBlocks: [],
		stats: {
			totalFavorites: 0,
			totalUserBlocks: 0,
			totalSystemBlocks: 0
		},
		currentBlockContent: null,

		// Состояния
		isLoading: false,
		error: null,

		// Действия
		fetchBlocks: async (params?: GetBlocksParams) => {
			set({ isLoading: true, error: null })
			try {
				const response = await getBlocks(params)
				set({
					favoriteBlocks: response.favoriteBlocks,
					userBlocks: response.userBlocks,
					systemBlocks: response.systemBlocks,
					stats: response.stats,
					isLoading: false
				})
			} catch (e) {
				const error = e instanceof Error ? e.message : 'Ошибка при загрузке блоков'
				set({ isLoading: false, error })
			}
		},

		fetchBlockContent: async (id: string) => {
			set({ isLoading: true, error: null })
			try {
				const content = await getBlockContent(id)
				set({ currentBlockContent: content, isLoading: false })
			} catch (e) {
				const error = e instanceof Error ? e.message : 'Ошибка при загрузке контента блока'
				set({ isLoading: false, error })
			}
		},

		addBlock: async (data: CreateBlockDto) => {
			try {
				set({ isLoading: true, error: null })
				await createBlock(data)
				await get().fetchBlocks()
			} catch (e) {
				const error = e instanceof Error ? e.message : 'Ошибка при создании блока'
				set({ isLoading: false, error })
			}
		},

		editBlock: async (id: string, data: UpdateBlockDto) => {
			try {
				set({ isLoading: true, error: null })
				await updateBlock(id, data)
				await get().fetchBlocks()
			} catch (e) {
				const error = e instanceof Error ? e.message : 'Ошибка при обновлении блока'
				set({ isLoading: false, error })
			}
		},

		removeBlock: async (id: string) => {
			try {
				set({ isLoading: true, error: null })
				await deleteBlock(id)
				await get().fetchBlocks()
			} catch (e) {
				const error = e instanceof Error ? e.message : 'Ошибка при удалении блока'
				set({ isLoading: false, error })
			}
		},

		toggleFavoriteBlock: async (id: string) => {
			try {
				set({ isLoading: true, error: null })
				await toggleFavorite(id)
				await get().fetchBlocks()
			} catch (e) {
				const error = e instanceof Error ? e.message : 'Ошибка при переключении избранного'
				set({ isLoading: false, error })
			}
		}
	}))

export const { Provider: ReusableBlocksProvider, useStore: useReusableBlocksStore } =
	createStoreContext(createReusableBlocksStore)
