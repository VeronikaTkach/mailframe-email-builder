import { Button } from '@consta/uikit/Button'
import { Modal } from '@consta/uikit/Modal'
import { Text } from '@consta/uikit/Text'

import { useTemplatesStore } from '../model/templates.store'

export const DeleteTemplateModal = () => {
	const { modals, operationTemplateId, closeDeleteConfirmModal, deleteTemplate, loading } =
		useTemplatesStore()

	if (!operationTemplateId) {
		return null
	}

	const handleDelete = () => {
		deleteTemplate(operationTemplateId)
	}

	return (
		<Modal
			isOpen={modals.deleteConfirm}
			onClickOutside={closeDeleteConfirmModal}
			onEsc={closeDeleteConfirmModal}
			hasOverlay
		>
			<div className='p-6'>
				<Text as='h3' size='l' view='primary' weight='bold' className='mb-4'>
					Подтвердите удаление
				</Text>
				<Text as='p' size='m' view='primary' className='mb-6'>
					Вы уверены, что хотите удалить этот шаблон? Это действие нельзя будет отменить.
				</Text>
				<div className='flex justify-end gap-4'>
					<Button
						label='Отмена'
						view='ghost'
						onClick={closeDeleteConfirmModal}
						disabled={loading.deleting}
					/>
					<Button
						label='Удалить'
						view='primary'
						onClick={handleDelete}
						loading={loading.deleting}
					/>
				</div>
			</div>
		</Modal>
	)
}
