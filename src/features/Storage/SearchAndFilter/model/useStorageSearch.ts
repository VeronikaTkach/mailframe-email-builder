import { useDebounce } from '@consta/uikit/useDebounce'
import { useEffect, useState } from 'react'

import { useStorageStore } from '@/entities/Storage'

export const useStorageSearch = () => {
	const {
		queryParams: { search },
		setSearchQuery
	} = useStorageStore()

	const [localSearch, setLocalSearch] = useState(search || '')

	const debouncedSetSearchQuery = useDebounce(setSearchQuery, 300)

	useEffect(() => {
		debouncedSetSearchQuery(localSearch)
	}, [localSearch, debouncedSetSearchQuery])

	const handleSearchChange = (value: string | null) => {
		setLocalSearch(value || '')
	}

	return {
		localSearch,
		handleSearchChange
	}
}
