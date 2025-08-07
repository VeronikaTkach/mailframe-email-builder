import { Button } from '@consta/uikit/Button'
import { Layout } from '@consta/uikit/Layout'
import { Modal } from '@consta/uikit/Modal'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import React, { useEffect, useState } from 'react'

import { useEditorTemplateStore } from '@/entities/EditorTemplate'

interface RenameTemplateModalProps {
	isOpen: boolean
	onClose: () => void
	isLoading?: boolean
}

export const RenameTemplateModal: React.FC<RenameTemplateModalProps> = ({
	isOpen,
	onClose,
	isLoading = false
}) => {
	const { template, updateName } = useEditorTemplateStore()
	const currentName = template?.name || ''
	const [newName, setNewName] = useState(currentName)

	useEffect(() => {
		if (isOpen) {
			setNewName(currentName)
		}
	}, [isOpen, currentName])

	const handleSave = async () => {
		if (newName.trim()) {
			await updateName(newName.trim())
			onClose()
		}
	}

	return (
		<Modal isOpen={isOpen} onEsc={onClose} hasOverlay onClickOutside={onClose}>
			<Layout direction='column' className='p-6' style={{ width: '400px' }}>
				<Text size='xl' weight='bold' className='mb-4'>
					Переименовать шаблон
				</Text>

				<TextField
					label='Название шаблона'
					value={newName}
					onChange={value => setNewName(value || '')}
					autoFocus
					className='mb-4'
				/>

				<Layout direction='row' className='justify-end gap-2'>
					<Button label='Отмена' view='ghost' onClick={onClose} disabled={isLoading} />
					<Button
						label='Сохранить'
						onClick={handleSave}
						disabled={!newName.trim() || isLoading}
						loading={isLoading}
					/>
				</Layout>
			</Layout>
		</Modal>
	)
}
