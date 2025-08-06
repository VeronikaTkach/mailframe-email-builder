import { IconSortDownCenter } from '@consta/icons/IconSortDownCenter'
import { IconSortUpCenter } from '@consta/icons/IconSortUpCenter'
import { Button } from '@consta/uikit/Button'
import { Select } from '@consta/uikit/Select'
import React from 'react'

import { SORT_BY_ITEMS, useStorageFilter } from '../model/useStorageFilter'
import { useStorageSearch } from '../model/useStorageSearch'

import { SearchInput } from './SearchInput'

export const StorageSearch: React.FC = () => {
	const { localSearch, handleSearchChange } = useStorageSearch()
	const { sortBy, sortOrder, handleSortChange, toggleSortOrder } = useStorageFilter()

	const selectedValue = SORT_BY_ITEMS.find(item => item.id === sortBy)
	const SortIcon = sortOrder === 'asc' ? IconSortUpCenter : IconSortDownCenter

	return (
		<div className='flex w-full items-center gap-2'>
			<Select
				size='xs'
				value={selectedValue}
				onChange={handleSortChange}
				items={SORT_BY_ITEMS}
				getItemLabel={item => item.label}
				placeholder='По названию'
				style={{ width: '200px' }}
			/>
			<Button view='ghost' size='xs' onlyIcon iconLeft={SortIcon} onClick={toggleSortOrder} />
			<SearchInput value={localSearch} onChange={handleSearchChange} />
		</div>
	)
}
