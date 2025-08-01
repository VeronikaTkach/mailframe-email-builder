import { Button } from '@consta/uikit/Button'
import { Popover } from '@consta/uikit/Popover'
import React from 'react'

import { useFilterPopover } from '../../model/useFilterPopover'
import { SHOW_ITEMS, SORT_BY_ITEMS, SORT_ORDER_ITEMS } from '../../model/useModuleSearch'

import { FilterSection } from './FilterSection'

interface FilterPopoverProps {
	anchorRef: React.RefObject<HTMLButtonElement | null>
	isVisible: boolean
	onClickOutside: () => void
}

export const FilterPopover: React.FC<FilterPopoverProps> = ({
	anchorRef,
	isVisible,
	onClickOutside
}) => {
	const {
		tags,
		sortBy,
		sortOrder,
		selectedTags,
		handleSortBySelect,
		handleSortOrderSelect,
		handleTagToggle,
		handleShowToggle,
		isShowItemActive,
		resetFilters
	} = useFilterPopover()
	if (!isVisible) return null

	// Проверяем, есть ли активные фильтры
	const hasActiveFilters =
		selectedTags.length > 0 ||
		sortBy !== 'createdAt' ||
		sortOrder !== 'desc' ||
		!SHOW_ITEMS.every(item => isShowItemActive(item))

	return (
		<Popover
			direction='downStartLeft'
			offset='2xs'
			anchorRef={anchorRef}
			onClickOutside={onClickOutside}
			className='z-10 !w-[310px] rounded-lg p-4'
			style={{
				backgroundColor: 'var(--color-bg-default)',
				boxShadow: '0 0 0 1px var(--color-bg-ghost)'
			}}
		>
			<div className='flex flex-col gap-4'>
				<FilterSection
					title='Показать'
					items={SHOW_ITEMS}
					onItemClick={handleShowToggle}
					isItemActive={isShowItemActive}
				/>

				<FilterSection
					title='Сортировка'
					items={SORT_BY_ITEMS}
					activeItemId={sortBy}
					onItemClick={handleSortBySelect}
				/>

				<FilterSection
					title='Порядок'
					items={SORT_ORDER_ITEMS}
					activeItemId={sortOrder}
					onItemClick={handleSortOrderSelect}
				/>

				<FilterSection
					title='Теги'
					items={tags.map(tag => ({
						id: tag.slug,
						label: tag.name + ' ' + '(' + tag.usageCount + ')'
					}))}
					activeItemId={selectedTags}
					onItemClick={item => {
						const tag = tags.find(t => t.slug === item.id)
						if (tag) handleTagToggle(tag)
					}}
				/>

				{hasActiveFilters && (
					<div className='mt-2 flex justify-center'>
						<Button label='Сбросить фильтры' view='ghost' size='s' onClick={resetFilters} />
					</div>
				)}
			</div>
		</Popover>
	)
}
