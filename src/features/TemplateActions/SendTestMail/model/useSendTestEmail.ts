import { useState } from 'react'
import { toast } from 'sonner'

import { type SendTestEmailDto, sendTestEmail } from '@/features/TemplateActions/api'

import { useEditorTemplateStore } from '@/entities/EditorTemplate'

export const useSendTestEmail = () => {
	const { template } = useEditorTemplateStore()
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const sendEmail = async (data: SendTestEmailDto) => {
		if (!template?.id) {
			setError('Template ID is not available.')
			return
		}
		setIsLoading(true)
		setError(null)

		try {
			const result = await sendTestEmail(template.id, data)
			if (result.success) {
				toast.success(`Письмо отправлено на указанный адрес: ${data.recipientEmail}`)
			} else if (!result.success) {
				toast.error(result.message)
			}
		} catch {
			toast.error('Произошла ошибка при отправке тестового письма')
		} finally {
			setIsLoading(false)
		}
	}

	const resetState = () => {
		setIsLoading(false)
		setError(null)
	}

	return {
		sendEmail,
		isLoading,
		error,
		resetState
	}
}
