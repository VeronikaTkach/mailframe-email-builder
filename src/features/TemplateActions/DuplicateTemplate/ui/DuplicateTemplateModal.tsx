import { Button } from '@consta/uikit/Button'
import { Layout } from '@consta/uikit/Layout'
import { Modal } from '@consta/uikit/Modal'
import { Text } from '@consta/uikit/Text'
import { useNavigate } from 'react-router-dom'

import { ROUTES } from '@/shared/constants'

import { useDuplicateTemplate } from '../model/useDuplicateTemplate'

interface DuplicateTemplateModalProps {
	isOpen: boolean
	onClose: () => void
}

export const DuplicateTemplateModal: React.FC<DuplicateTemplateModalProps> = ({
	isOpen,
	onClose
}) => {
	const { isLoading, handleDuplicate } = useDuplicateTemplate()
	const navigate = useNavigate()

	const onConfirm = async () => {
		const newTemplateId = await handleDuplicate()
		if (newTemplateId) {
			navigate(ROUTES.TEMPLATE.replace(':templateId', newTemplateId))
			onClose()
		}
	}

	return (
		<Modal isOpen={isOpen} onEsc={onClose} hasOverlay onClickOutside={onClose}>
			<Layout direction='column' className='p-6' style={{ width: '400px' }}>
				<Text size='xl' weight='bold' className='mb-4'>
					Дублирование шаблона
				</Text>
				<Text as='p' className='mb-6'>
					Создать копию данного шаблона?
				</Text>
				<Layout direction='row' className='justify-end gap-2'>
					<Button label='Отмена' view='ghost' onClick={onClose} disabled={isLoading} />
					<Button label='Подтвердить' view='primary' onClick={onConfirm} loading={isLoading} />
				</Layout>
			</Layout>
		</Modal>
	)
}
