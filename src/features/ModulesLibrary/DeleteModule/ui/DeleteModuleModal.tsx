import { Button } from '@consta/uikit/Button'
import { Layout } from '@consta/uikit/Layout'
import { Modal } from '@consta/uikit/Modal'
import { Text } from '@consta/uikit/Text'
import React from 'react'

import { useDeleteModuleModal } from '../model/useDeleteModuleModal'

interface DeleteModuleModalProps {
	isOpen: boolean
	moduleName: string
	moduleId: string
	onClose: () => void
}

export const DeleteModuleModal: React.FC<DeleteModuleModalProps> = ({
	isOpen,
	moduleName,
	moduleId,
	onClose
}) => {
	const { handleConfirmDelete } = useDeleteModuleModal({ moduleId, onClose })

	return (
		<Modal isOpen={isOpen} onEsc={onClose} hasOverlay onClickOutside={onClose}>
			<Layout direction='column' className='p-6' style={{ width: '400px' }}>
				<Text size='xl' weight='bold' className='mb-4'>
					Удалить модуль
				</Text>
				<Text as='p' size='m' view='secondary' className='mb-6'>
					{`Удалить модуль «${moduleName}»? Это действие нельзя будет отменить.`}
				</Text>
				<Layout direction='row' className='justify-end gap-2'>
					<Button label='Отмена' view='ghost' onClick={onClose} />
					<Button
						label='Удалить'
						view='primary'
						onClick={handleConfirmDelete}
						style={{ background: 'var(--color-bg-alert)' }}
					/>
				</Layout>
			</Layout>
		</Modal>
	)
}
