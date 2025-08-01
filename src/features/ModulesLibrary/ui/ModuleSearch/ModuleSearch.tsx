import { IconFunnel } from '@consta/icons/IconFunnel'
import { Button } from '@consta/uikit/Button'
import React, { useRef } from 'react'

import { useModuleSearch } from '../../model/useModuleSearch'

import { FilterPopover } from './FilterPopover'
import { SearchInput } from './SearchInput'

export const ModuleSearch: React.FC = () => {
	const { isPopoverVisible, localSearch, handleSearchChange, togglePopover, closePopover } =
		useModuleSearch()

	const anchorRef = useRef<HTMLButtonElement>(null)

	return (
		<div className='flex items-center gap-2 p-2'>
			<SearchInput value={localSearch} onChange={handleSearchChange} />

			<Button
				ref={anchorRef}
				onlyIcon
				iconLeft={IconFunnel}
				view='ghost'
				size='s'
				onClick={togglePopover}
			/>

			<FilterPopover
				anchorRef={anchorRef}
				isVisible={isPopoverVisible}
				onClickOutside={closePopover}
			/>
		</div>
	)
}
