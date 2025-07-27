import { apiInstance, handleApiError } from '@/shared/api'

import type {
	CreateTemplateDto,
	GetTemplatesParams,
	GetTemplatesResponseDto,
	SendTestEmailDto,
	SendTestEmailResponseDto,
	TemplateDetailDto,
	TemplateListItemDto,
	TemplatePreviewDto,
	ToggleFavoriteResponse,
	UpdateTemplateDto
} from './types'

// GET /api/v1/templates - Получение списка шаблонов
export const getTemplates = async (
	params?: GetTemplatesParams
): Promise<GetTemplatesResponseDto> => {
	try {
		const { data } = await apiInstance.get<GetTemplatesResponseDto>('/v1/templates', {
			params
		})
		return data
	} catch (e: unknown) {
		throw handleApiError(e)
	}
}

// POST /api/v1/templates - Создание нового шаблона
export const createTemplate = async (
	templateData: CreateTemplateDto
): Promise<TemplateListItemDto> => {
	try {
		const { data } = await apiInstance.post<TemplateListItemDto>('/v1/templates', templateData)
		return data
	} catch (e: unknown) {
		throw handleApiError(e)
	}
}

// GET /api/v1/templates/{id} - Получение шаблона
export const getTemplate = async (id: string): Promise<TemplateDetailDto> => {
	try {
		const { data } = await apiInstance.get<TemplateDetailDto>(`/v1/templates/${id}`)
		return data
	} catch (e: unknown) {
		throw handleApiError(e)
	}
}

// PATCH /api/v1/templates/{id} - Обновление шаблона
export const updateTemplate = async (
	id: string,
	templateData: UpdateTemplateDto
): Promise<TemplateListItemDto> => {
	try {
		const { data } = await apiInstance.patch<TemplateListItemDto>(
			`/v1/templates/${id}`,
			templateData
		)
		return data
	} catch (e: unknown) {
		throw handleApiError(e)
	}
}

// DELETE /api/v1/templates/{id} - Удаление шаблона
export const deleteTemplate = async (id: string): Promise<void> => {
	try {
		await apiInstance.delete(`/v1/templates/${id}`)
	} catch (e: unknown) {
		throw handleApiError(e)
	}
}

// POST /api/v1/templates/{id}/copy - Дублирование шаблона
export const duplicateTemplate = async (id: string): Promise<TemplateListItemDto> => {
	try {
		const { data } = await apiInstance.post<TemplateListItemDto>(`/v1/templates/${id}/copy`)
		return data
	} catch (e: unknown) {
		throw handleApiError(e)
	}
}

// POST /api/v1/templates/{id}/favorite - Переключение избранного
export const toggleFavorite = async (id: string): Promise<ToggleFavoriteResponse> => {
	try {
		const { data } = await apiInstance.post<ToggleFavoriteResponse>(`/v1/templates/${id}/favorite`)
		return data
	} catch (e: unknown) {
		throw handleApiError(e)
	}
}

// GET /api/v1/templates/{id}/preview - Предпросмотр шаблона
export const getTemplatePreview = async (id: string): Promise<TemplatePreviewDto> => {
	try {
		const { data } = await apiInstance.get<TemplatePreviewDto>(`/v1/templates/${id}/preview`)
		return data
	} catch (e: unknown) {
		throw handleApiError(e)
	}
}

// POST /api/v1/templates/{id}/send-test - Отправка тестового письма
export const sendTestEmail = async (
	id: string,
	emailData: SendTestEmailDto
): Promise<SendTestEmailResponseDto> => {
	try {
		const { data } = await apiInstance.post<SendTestEmailResponseDto>(
			`/v1/templates/${id}/send-test`,
			emailData
		)
		return data
	} catch (e: unknown) {
		throw handleApiError(e)
	}
}
