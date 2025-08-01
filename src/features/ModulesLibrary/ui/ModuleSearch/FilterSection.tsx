import { ChipsItem } from '@consta/uikit/Chips'
import { Text } from '@consta/uikit/Text'
import React from 'react'

import { type FilterItem } from '../../model/useModuleSearch'

interface FilterSectionProps {
	title?: string
	items: FilterItem[]
	activeItemId?: string | string[]
	onItemClick: (item: FilterItem) => void
	isItemActive?: (item: FilterItem) => boolean
}

export const FilterSection: React.FC<FilterSectionProps> = ({
	title,
	items,
	activeItemId,
	onItemClick,
	isItemActive
}) => {
	const isActive = (item: FilterItem) => {
		if (isItemActive) {
			return isItemActive(item)
		}

		if (Array.isArray(activeItemId)) {
			return activeItemId.includes(item.id)
		}

		return item.id === activeItemId
	}

	return (
		<div>
			{title && (
				<Text view='secondary' size='xs' className='mb-1'>
					{title}
				</Text>
			)}
			<div className='mb-3 border-b border-gray-200' />
			<div className='flex flex-wrap gap-1'>
				{items.map(item => (
					<ChipsItem
						key={item.id}
						label={item.label}
						size='xs'
						onClick={() => onItemClick(item)}
						active={isActive(item)}
						interactive
					/>
				))}
			</div>
		</div>
	)
}
