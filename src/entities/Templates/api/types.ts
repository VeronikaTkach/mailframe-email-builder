// Запросы
export interface CreateTemplateDto {
	name?: string
	editorState?: Record<string, unknown>
	bodyHtml?: string
	variableMapping?: Record<string, { fieldKey: string; default: string }>
	tagIds?: string[]
}

export interface UpdateTemplateDto {
	name?: string
	editorState?: Record<string, unknown>
	bodyHtml?: string
	variableMapping?: Record<string, { fieldKey: string; default: string }>
	tagIds?: string[]
}

export interface SendTestEmailDto {
	recipientEmail: string
	subject?: string
	testVariables?: Record<string, string>
}

// Основные типы ответов
export interface TemplateListItemDto {
	id: string
	name: string
	previewUrl?: string
	createdAt: string
	updatedAt: string
	isFavorite: boolean
	isOwner: boolean
	isLibrary: boolean
	isSystem: boolean
	tags: Array<{
		id: string
		name: string
		slug: string
	}>
}

export interface TemplateDetailDto {
	id: string
	name: string
	editorState: Record<string, unknown>
	bodyHtml: string
	variableMapping: Record<string, { fieldKey: string; default: string }>
	previewUrl?: string
	createdAt: string
	updatedAt: string
	isFavorite: boolean
	isOwner: boolean
	isLibrary: boolean
	isSystem: boolean
	tags: Array<{
		id: string
		name: string
		slug: string
	}>
}

export interface TemplatePreviewDto {
	id: string
	name: string
	previewUrl?: string
	createdAt: string
	updatedAt: string
	isFavorite: boolean
	isOwner: boolean
	isLibrary: boolean
	tags: Array<{
		id: string
		name: string
		slug: string
	}>
}

export interface GetTemplatesResponseDto {
	favoriteTemplates: TemplateListItemDto[]
	templates: TemplateListItemDto[]
}

export interface SendTestEmailResponseDto {
	success: boolean
	message: string
}

export interface ToggleFavoriteResponse {
	isFavorite: boolean
}

// Параметры запросов
export interface GetTemplatesParams {
	tab?: 'my' | 'library'
	tags?: string[]
	search?: string
	sortBy?: 'name' | 'createdAt' | 'updatedAt'
	sortOrder?: 'asc' | 'desc'
}
