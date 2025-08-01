import { useMemo } from 'react'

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
		const content = await fetchBlockContent(module.id)
		console.log('Module content:', content)
	}

	const hasModules = sections.length > 0

	return {
		sections,
		hasModules,
		handleSelectModule
	}
}
