import { useDebounce } from '@consta/uikit/useDebounce'
import { useEffect, useState } from 'react'

import { useReusableBlocksStore } from '@/entities/ReusableBlocks'

export type FilterItem = {
	id: string
	label: string
}

export const SORT_BY_ITEMS: FilterItem[] = [
	{ id: 'createdAt', label: 'По дате создания' },
	{ id: 'name', label: 'По названию' }
]

export const SORT_ORDER_ITEMS: FilterItem[] = [
	{ id: 'desc', label: 'По убыванию' },
	{ id: 'asc', label: 'По возрастанию' }
]

export const SHOW_ITEMS: FilterItem[] = [
	{ id: 'favorites', label: 'Избранное' },
	{ id: 'user', label: 'Сохраненное' },
	{ id: 'system', label: 'Библиотека' }
]

export const useModuleSearch = () => {
	const { searchQuery, sortBy, sortOrder, selectedTags, setSearchQuery, fetchBlocks } =
		useReusableBlocksStore()

	const [isPopoverVisible, setIsPopoverVisible] = useState(false)
	const [localSearch, setLocalSearch] = useState(searchQuery)

	const debouncedSetSearchQuery = useDebounce(setSearchQuery, 300)
	const debouncedFetchBlocks = useDebounce(fetchBlocks, 300)

	useEffect(() => {
		debouncedSetSearchQuery(localSearch)
	}, [localSearch, debouncedSetSearchQuery])

	useEffect(() => {
		debouncedFetchBlocks()
	}, [searchQuery, sortBy, sortOrder, selectedTags, debouncedFetchBlocks])

	const handleSearchChange = (value: string | null) => {
		setLocalSearch(value || '')
	}

	const togglePopover = () => {
		setIsPopoverVisible(!isPopoverVisible)
	}

	const closePopover = () => {
		setIsPopoverVisible(false)
	}

	return {
		isPopoverVisible,
		localSearch,
		handleSearchChange,
		togglePopover,
		closePopover
	}
}
