import { useState } from 'react'
import { toast } from 'sonner'

import { type ErrorResponse, handleApiError } from '@/shared/api'

import { uploadFileApi } from '../api/upload.api'
import type { FileUploadResponse } from '../model/types'

interface UseFileUploadResult {
	upload: (file: File) => Promise<FileUploadResponse | null>
	isLoading: boolean
	error: ErrorResponse | null
}

export const useFileUpload = (): UseFileUploadResult => {
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState<ErrorResponse | null>(null)

	const upload = async (file: File): Promise<FileUploadResponse | null> => {
		setIsLoading(true)
		setError(null)

		try {
			const response = await uploadFileApi({ file })
			toast.success(`Файл "${file.name}" успешно загружен.`)
			return response
		} catch (e) {
			const errorResponse = handleApiError(e)
			setError(errorResponse)
			toast.error(errorResponse.message)
			return null
		} finally {
			setIsLoading(false)
		}
	}

	return { upload, isLoading, error }
}
