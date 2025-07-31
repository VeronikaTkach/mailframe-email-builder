import type { Module } from './types'

export const MOCK_MODULES: Module[] = [
	{
		id: 'module-1',
		name: 'Шапка письма',
		description: 'Стандартная шапка письма с логотипом',
		thumbnail: 'https://via.placeholder.com/100x50'
	},
	{
		id: 'module-2',
		name: 'Подвал письма',
		description: 'Стандартный подвал с контактами',
		thumbnail: 'https://via.placeholder.com/100x50'
	},
	{
		id: 'module-3',
		name: 'Блок с товарами',
		description: 'Блок для отображения товаров',
		thumbnail: 'https://via.placeholder.com/100x50'
	}
]
