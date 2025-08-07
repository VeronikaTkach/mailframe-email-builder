import { useState } from 'react'
import { toast } from 'sonner'

import { duplicateTemplate } from '@/features/TemplateActions/api'

import { useEditorTemplateStore } from '@/entities/EditorTemplate'

export const useDuplicateTemplate = () => {
	const { template } = useEditorTemplateStore()
	const [isLoading, setIsLoading] = useState(false)

	const handleDuplicate = async (): Promise<string | null> => {
		if (!template?.id) {
			toast.error('ID шаблона не найден.')
			return null
		}

		setIsLoading(true)

		try {
			const newTemplate = await duplicateTemplate(template.id)
			if (newTemplate && newTemplate.id) {
				toast.success('Шаблон успешно скопирован!')
				return newTemplate.id
			}
			toast.error('Не удалось получить ID нового шаблона.')
			return null
		} catch {
			toast.error('Произошла ошибка при копировании шаблона.')
			return null
		} finally {
			setIsLoading(false)
		}
	}

	return {
		isLoading,
		handleDuplicate
	}
}
