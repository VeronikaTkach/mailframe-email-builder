export {
	createTemplate,
	deleteTemplate,
	duplicateTemplate,
	getTemplate,
	getTemplatePreview,
	getTemplates,
	sendTestEmail,
	toggleFavorite,
	updateTemplate
} from './api'

export type {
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
