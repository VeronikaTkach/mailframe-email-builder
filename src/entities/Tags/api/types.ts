// Запросы
export interface CreateTagDto {
	name: string
}

// Основные типы ответов
export interface TagResponseDto {
	id: string
	name: string
	slug: string
	createdAt: string
	updatedAt: string
}

export interface GetTagsResponseDto {
	tags: TagResponseDto[]
}

// Ответы на удаление
export interface DeleteTagResponseDto {
	success: boolean
}
