import { Button } from '@consta/uikit/Button'
import { Modal } from '@consta/uikit/Modal'
import { Text } from '@consta/uikit/Text'
import React from 'react'

import { useDeleteModuleModal } from '../../model/useDeleteModuleModal'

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
		<Modal isOpen={isOpen} hasOverlay onClickOutside={onClose} onEsc={onClose} className='!w-auto'>
			<div className='flex flex-col p-4'>
				<Text as='p' size='l' view='primary' className='mb-4'>
					{`Удалить модуль «${moduleName}»?`}
				</Text>
				<Text as='p' size='m' view='secondary' className='mb-6'>
					Это действие нельзя будет отменить.
				</Text>
				<div className='flex justify-end gap-x-2'>
					<Button label='Отмена' view='ghost' onClick={onClose} />
					<Button
						label='Удалить'
						view='primary'
						onClick={handleConfirmDelete}
						style={{ backgroundColor: 'var(--color-bg-alert)' }}
					/>
				</div>
			</div>
		</Modal>
	)
}
