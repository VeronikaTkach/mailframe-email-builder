import { IconAdd } from '@consta/icons/IconAdd'
import { Card } from '@consta/uikit/Card'
import { Text } from '@consta/uikit/Text'
import { useNavigate } from 'react-router-dom'

import { useTemplatesStore } from '../model/templates.store'

export const CreateTemplateCard = () => {
	const navigate = useNavigate()
	const { createTemplate, loading } = useTemplatesStore()

	const handleCreateClick = async () => {
		const newTemplate = await createTemplate({ name: 'Новый шаблон' })
		if (newTemplate) {
			navigate(`/templates/${newTemplate.id}`)
		}
	}

	return (
		<Card
			className='flex h-full cursor-pointer flex-col items-center justify-center border-2 border-dashed border-gray-300 bg-transparent p-4 transition-all hover:border-gray-400 hover:bg-gray-50'
			onClick={handleCreateClick}
		>
			{loading.creating ? (
				<Text>Создание...</Text>
			) : (
				<>
					<IconAdd size='l' view='secondary' />
					<Text view='secondary' size='l' className='mt-2'>
						Создать шаблон
					</Text>
				</>
			)}
		</Card>
	)
}
