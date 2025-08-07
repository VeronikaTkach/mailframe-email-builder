import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { deleteTemplate } from '@/features/TemplateActions/api'

import { ROUTES } from '@/shared/constants'

import { useEditorTemplateStore } from '@/entities/EditorTemplate'

export const useDeleteTemplate = () => {
	const { template } = useEditorTemplateStore()
	const navigate = useNavigate()
	const [isLoading, setIsLoading] = useState(false)

	const handleDelete = async () => {
		if (!template?.id) {
			toast.error('ID шаблона не найден.')
			return
		}

		setIsLoading(true)

		try {
			await deleteTemplate(template.id)
			toast.success('Шаблон успешно удален!')
			navigate(ROUTES.TEMPLATES)
		} catch {
			toast.error('Произошла ошибка при удалении шаблона.')
		} finally {
			setIsLoading(false)
		}
	}

	return {
		isLoading,
		handleDelete
	}
}
