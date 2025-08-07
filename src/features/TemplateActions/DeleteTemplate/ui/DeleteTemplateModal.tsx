import { Button } from '@consta/uikit/Button'
import { Layout } from '@consta/uikit/Layout'
import { Modal } from '@consta/uikit/Modal'
import { Text } from '@consta/uikit/Text'

import { useDeleteTemplate } from '../model/useDeleteTemplate'

interface DeleteTemplateModalProps {
	isOpen: boolean
	onClose: () => void
}

export const DeleteTemplateModal: React.FC<DeleteTemplateModalProps> = ({ isOpen, onClose }) => {
	const { isLoading, handleDelete } = useDeleteTemplate()

	const onConfirm = async () => {
		await handleDelete()
		onClose()
	}

	return (
		<Modal isOpen={isOpen} onEsc={onClose} hasOverlay onClickOutside={onClose}>
			<Layout direction='column' className='p-6' style={{ width: '400px' }}>
				<Text size='xl' weight='bold' className='mb-4'>
					Удаление шаблона
				</Text>
				<Text as='p' className='mb-6'>
					Вы уверены, что хотите удалить шаблон?
				</Text>
				<Layout direction='row' className='justify-end gap-2'>
					<Button label='Отмена' view='ghost' onClick={onClose} disabled={isLoading} />
					<Button
						label='Удалить'
						view='primary'
						onClick={onConfirm}
						loading={isLoading}
						style={{ background: 'var(--color-bg-alert)' }}
					/>
				</Layout>
			</Layout>
		</Modal>
	)
}
