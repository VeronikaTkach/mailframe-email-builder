import { useEditor } from '@craftjs/core'
import { useMemo } from 'react'

import { addToCanvas } from './addToCanvas'
import { blocksToModules } from './mappers'
import type { Module } from './types'
import { useReusableBlocksStore } from '@/entities/ReusableBlocks'

export const useModuleList = () => {
	const {
		favoriteBlocks,
		userBlocks,
		systemBlocks,
		showFavorites,
		showUserBlocks,
		showSystemBlocks,
		stats,
		fetchBlockContent
	} = useReusableBlocksStore()
	const { actions, query } = useEditor()

	const sections = useMemo(() => {
		const allSections = [
			{
				title: 'Избранное',
				count: stats.totalFavorites,
				modules: showFavorites ? blocksToModules(favoriteBlocks) : [],
				isVisible: showFavorites && favoriteBlocks.length > 0
			},
			{
				title: 'Сохраненные',
				count: stats.totalUserBlocks,
				modules: showUserBlocks ? blocksToModules(userBlocks) : [],
				isVisible: showUserBlocks && userBlocks.length > 0
			},
			{
				title: 'Библиотека',
				count: stats.totalSystemBlocks,
				modules: showSystemBlocks ? blocksToModules(systemBlocks) : [],
				isVisible: showSystemBlocks && systemBlocks.length > 0
			}
		]
		return allSections.filter(section => section.isVisible)
	}, [
		favoriteBlocks,
		userBlocks,
		systemBlocks,
		showFavorites,
		showUserBlocks,
		showSystemBlocks,
		stats
	])

	const handleSelectModule = async (module: Module) => {
		try {
			const block = await fetchBlockContent(module.id)
			if (block && block.content) {
				const blockContent =
					typeof block.content === 'string' ? JSON.parse(block.content) : block.content
				addToCanvas(blockContent, actions, query)
			}
		} catch (error) {
			console.error('Ошибка при добавлении модуля:', error)
		}
	}

	const hasModules = sections.length > 0

	return {
		sections,
		hasModules,
		handleSelectModule
	}
}
