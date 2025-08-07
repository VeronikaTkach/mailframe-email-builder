import { IconSelect } from '@consta/icons/IconSelect'
import { IconSelectOpen } from '@consta/icons/IconSelectOpen'
import { Button } from '@consta/uikit/Button'
import { ContextMenu } from '@consta/uikit/ContextMenu'
import React, { useRef, useState } from 'react'

import {
	DeleteTemplateModal,
	DuplicateTemplateModal,
	ExportTemplateModal,
	RenameTemplateModal,
	SendTestEmailModal,
	menuItems,
	useDeleteTemplateModal,
	useDuplicateTemplateModal,
	useExportTemplateModal,
	useRenameModal,
	useSendTestEmailModal
} from '@/features/TemplateActions'

export const ActionsMenu = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const menuAnchorRef = useRef<HTMLButtonElement>(null)
	const {
		isModalOpen: isRenameModalOpen,
		openModal: openRenameModal,
		closeModal: closeRenameModal
	} = useRenameModal()

	const {
		isModalOpen: isSendTestModalOpen,
		openModal: openSendTestModal,
		closeModal: closeSendTestModal
	} = useSendTestEmailModal()

	const {
		isModalOpen: isExportModalOpen,
		openModal: openExportModal,
		closeModal: closeExportModal
	} = useExportTemplateModal()

	const {
		isModalOpen: isDuplicateModalOpen,
		openModal: openDuplicateModal,
		closeModal: closeDuplicateModal
	} = useDuplicateTemplateModal()

	const {
		isModalOpen: isDeleteModalOpen,
		openModal: openDeleteModal,
		closeModal: closeDeleteModal
	} = useDeleteTemplateModal()

	const handleMenuClick = (e: React.MouseEvent) => {
		e.stopPropagation()
		setIsMenuOpen(!isMenuOpen)
	}

	const handleItemClick = (item: (typeof menuItems)[number]) => {
		switch (item.id) {
			case 'sendTestEmail':
				openSendTestModal()
				break
			case 'export':
				openExportModal()
				break
			case 'rename':
				openRenameModal()
				break
			case 'copy':
				openDuplicateModal()
				break
			case 'delete':
				openDeleteModal()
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
			<RenameTemplateModal isOpen={isRenameModalOpen} onClose={closeRenameModal} />
			<SendTestEmailModal isOpen={isSendTestModalOpen} onClose={closeSendTestModal} />
			<ExportTemplateModal isOpen={isExportModalOpen} onClose={closeExportModal} />
			<DuplicateTemplateModal isOpen={isDuplicateModalOpen} onClose={closeDuplicateModal} />
			<DeleteTemplateModal isOpen={isDeleteModalOpen} onClose={closeDeleteModal} />
		</>
	)
}
