import { IconSelect } from '@consta/icons/IconSelect'
import { IconSelectOpen } from '@consta/icons/IconSelectOpen'
import { Button } from '@consta/uikit/Button'
import { ContextMenu } from '@consta/uikit/ContextMenu'
import React, { useRef, useState } from 'react'

import { RenameTemplateModal, menuItems, useRenameModal } from '@/features/TemplateActions'

export const ActionsMenu = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const menuAnchorRef = useRef<HTMLButtonElement>(null)
	const { isModalOpen, openModal: openRenameModal, closeModal: closeRenameModal } = useRenameModal()

	const handleMenuClick = (e: React.MouseEvent) => {
		e.stopPropagation()
		setIsMenuOpen(!isMenuOpen)
	}

	const handleItemClick = (item: (typeof menuItems)[number]) => {
		switch (item.id) {
			case 'sendTestEmail':
				console.log('Action: sendTestEmail')
				break
			case 'export':
				console.log('Action: export')
				break
			case 'rename':
				openRenameModal()
				break
			case 'copy':
				console.log('Action: copy')
				break
			case 'delete':
				console.log('Action: delete')
				break
			default:
				console.log('Unknown action')
		}
		setIsMenuOpen(false)
	}

	return (
		<>
			<Button
				ref={menuAnchorRef}
				onClick={handleMenuClick}
				label='Меню шаблона'
				iconRight={isMenuOpen ? IconSelectOpen : IconSelect}
				view='primary'
			/>
			<ContextMenu
				isOpen={isMenuOpen}
				items={menuItems}
				getItemLabel={item => item.label}
				getItemLeftIcon={item => item.leftIcon}
				onItemClick={handleItemClick}
				anchorRef={menuAnchorRef as React.RefObject<HTMLElement>}
				onClickOutside={() => setIsMenuOpen(false)}
				direction='downStartRight'
				offset='xs'
			/>
			<RenameTemplateModal isOpen={isModalOpen} onClose={closeRenameModal} />
		</>
	)
}
