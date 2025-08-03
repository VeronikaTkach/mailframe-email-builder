import { create } from 'zustand'

import { createStoreContext } from '@/shared/lib'

import {
	type CreateTemplateDto,
	type GetTemplatesParams,
	type GetTemplatesResponseDto,
	type SendTestEmailDto,
	type TemplateDetailDto,
	type TemplateListItemDto,
	type TemplatePreviewDto,
	createTemplate as apiCreateTemplate,
	deleteTemplate as apiDeleteTemplate,
	duplicateTemplate as apiDuplicateTemplate,
	sendTestEmail as apiSendTestEmail,
	toggleFavorite as apiToggleFavorite,
	getTemplate,
	getTemplatePreview,
	getTemplates
} from '../api'

// Типы для стора
export interface TemplatesStore {
	// Данные
	userTemplatesData: GetTemplatesResponseDto | null
	libraryTemplatesData: GetTemplatesResponseDto | null
	selectedTemplate: TemplateDetailDto | null
	previewTemplate: TemplatePreviewDto | null

	// Параметры фильтрации для пользовательских шаблонов
	userFilters: {
		search: string
		tags: string[]
		sortBy: 'name' | 'createdAt' | 'updatedAt'
		sortOrder: 'asc' | 'desc'
	}

	// Параметры фильтрации для системных шаблонов
	libraryFilters: {
		search: string
		tags: string[]
		sortBy: 'name' | 'createdAt' | 'updatedAt'
		sortOrder: 'asc' | 'desc'
	}

	// Состояния загрузки
	loading: {
		userTemplates: boolean
		libraryTemplates: boolean
		templateDetail: boolean
		preview: boolean
		sendingTest: boolean
		toggleFavorite: boolean
		duplicating: boolean
		deleting: boolean
		creating: boolean
	}

	// Состояния ошибок
	errors: {
		userTemplates: string | null
		libraryTemplates: string | null
		templateDetail: string | null
		preview: string | null
		sendingTest: string | null
		toggleFavorite: string | null
		duplicating: string | null
		deleting: string | null
		creating: string | null
	}

	// Модальные окна
	modals: {
		preview: boolean
		sendTest: boolean
		deleteConfirm: boolean
	}

	operationTemplateId: string | null

	// Методы
	fetchUserTemplates: () => Promise<void>
	fetchLibraryTemplates: () => Promise<void>
	fetchAllTemplates: () => Promise<void>
	createTemplate: (templateData: CreateTemplateDto) => Promise<TemplateListItemDto | null>

	// Методы для работы с фильтрами пользовательских шаблонов
	setUserSearch: (search: string) => void
	setUserTags: (tags: string[]) => void
	setUserSortBy: (sortBy: 'name' | 'createdAt' | 'updatedAt') => void
	setUserSortOrder: (sortOrder: 'asc' | 'desc') => void
	resetUserFilters: () => void

	// Методы для работы с фильтрами системных шаблонов
	setLibrarySearch: (search: string) => void
	setLibraryTags: (tags: string[]) => void
	setLibrarySortBy: (sortBy: 'name' | 'createdAt' | 'updatedAt') => void
	setLibrarySortOrder: (sortOrder: 'asc' | 'desc') => void
	resetLibraryFilters: () => void

	// Операции с шаблонами
	fetchTemplateDetail: (id: string) => Promise<void>
	fetchTemplatePreview: (id: string) => Promise<void>
	toggleFavorite: (id: string) => Promise<void>
	duplicateTemplate: (id: string) => Promise<TemplateListItemDto | null>
	deleteTemplate: (id: string) => Promise<void>
	sendTestEmail: (id: string, data: SendTestEmailDto) => Promise<void>

	// Управление модальными окнами
	openPreviewModal: (id: string) => void
	closePreviewModal: () => void
	openSendTestModal: (id: string) => void
	closeSendTestModal: () => void
	openDeleteConfirmModal: (id: string) => void
	closeDeleteConfirmModal: () => void

	// Вспомогательные методы
	determineTemplateType: (id: string) => 'user' | 'library' | null
}

// Создание стора
const createTemplatesStore = () =>
	create<TemplatesStore>((set, get) => ({
		// Начальное состояние
		userTemplatesData: null,
		libraryTemplatesData: null,
		selectedTemplate: null,
		previewTemplate: null,

		// Параметры фильтрации для пользовательских шаблонов
		userFilters: {
			search: '',
			tags: [],
			sortBy: 'createdAt',
			sortOrder: 'desc'
		},

		// Параметры фильтрации для системных шаблонов
		libraryFilters: {
			search: '',
			tags: [],
			sortBy: 'createdAt',
			sortOrder: 'desc'
		},

		// Состояния загрузки
		loading: {
			userTemplates: false,
			libraryTemplates: false,
			templateDetail: false,
			preview: false,
			sendingTest: false,
			toggleFavorite: false,
			duplicating: false,
			deleting: false,
			creating: false
		},

		// Состояния ошибок
		errors: {
			userTemplates: null,
			libraryTemplates: null,
			templateDetail: null,
			preview: null,
			sendingTest: null,
			toggleFavorite: null,
			duplicating: null,
			deleting: null,
			creating: null
		},

		// Модальные окна
		modals: {
			preview: false,
			sendTest: false,
			deleteConfirm: false
		},

		operationTemplateId: null,

		// Вспомогательная функция для определения типа шаблона
		determineTemplateType: (id: string): 'user' | 'library' | null => {
			const { userTemplatesData, libraryTemplatesData } = get()

			// Проверяем в пользовательских шаблонах
			const inUserFavorites = userTemplatesData?.favoriteTemplates.some(t => t.id === id)
			const inUserTemplates = userTemplatesData?.templates.some(t => t.id === id)

			if (inUserFavorites || inUserTemplates) {
				return 'user'
			}

			// Проверяем в системных шаблонах
			const inLibraryFavorites = libraryTemplatesData?.favoriteTemplates.some(t => t.id === id)
			const inLibraryTemplates = libraryTemplatesData?.templates.some(t => t.id === id)

			if (inLibraryFavorites || inLibraryTemplates) {
				return 'library'
			}

			return null // Шаблон не найден
		},

		// Методы для загрузки данных
		fetchUserTemplates: async () => {
			const { userFilters } = get()

			set({
				loading: { ...get().loading, userTemplates: true },
				errors: { ...get().errors, userTemplates: null }
			})

			try {
				const params: GetTemplatesParams = {
					tab: 'my',
					search: userFilters.search || undefined,
					tags: userFilters.tags.length > 0 ? userFilters.tags : undefined,
					sortBy: userFilters.sortBy,
					sortOrder: userFilters.sortOrder
				}

				const data = await getTemplates(params)

				// Добавляем флаг isOwner для пользовательских шаблонов
				const augmentedData = {
					favoriteTemplates: data.favoriteTemplates.map(t => ({ ...t, isOwner: true })),
					templates: data.templates.map(t => ({ ...t, isOwner: true }))
				}

				set({ userTemplatesData: augmentedData })
			} catch (error) {
				set({
					errors: {
						...get().errors,
						userTemplates: 'Ошибка при загрузке пользовательских шаблонов'
					}
				})
				console.error('Ошибка при загрузке пользовательских шаблонов:', error)
			} finally {
				set({ loading: { ...get().loading, userTemplates: false } })
			}
		},

		fetchLibraryTemplates: async () => {
			const { libraryFilters } = get()

			set({
				loading: { ...get().loading, libraryTemplates: true },
				errors: { ...get().errors, libraryTemplates: null }
			})

			try {
				const params: GetTemplatesParams = {
					tab: 'library',
					search: libraryFilters.search || undefined,
					tags: libraryFilters.tags.length > 0 ? libraryFilters.tags : undefined,
					sortBy: libraryFilters.sortBy,
					sortOrder: libraryFilters.sortOrder
				}

				const data = await getTemplates(params)

				// Добавляем флаг isOwner для системных шаблонов
				const augmentedData = {
					favoriteTemplates: data.favoriteTemplates.map(t => ({ ...t, isOwner: false })),
					templates: data.templates.map(t => ({ ...t, isOwner: false }))
				}

				set({ libraryTemplatesData: augmentedData })
			} catch (error) {
				set({
					errors: {
						...get().errors,
						libraryTemplates: 'Ошибка при загрузке системных шаблонов'
					}
				})
				console.error('Ошибка при загрузке системных шаблонов:', error)
			} finally {
				set({ loading: { ...get().loading, libraryTemplates: false } })
			}
		},

		fetchAllTemplates: async () => {
			// Загружаем оба типа шаблонов параллельно
			await Promise.all([get().fetchUserTemplates(), get().fetchLibraryTemplates()])
		},

		createTemplate: async templateData => {
			set({
				loading: { ...get().loading, creating: true },
				errors: { ...get().errors, creating: null }
			})
			try {
				const newTemplate = await apiCreateTemplate(templateData)
				set({ loading: { ...get().loading, creating: false } })
				return newTemplate
			} catch (e: unknown) {
				const error = e instanceof Error ? e.message : 'Не удалось создать шаблон'
				set({
					loading: { ...get().loading, creating: false },
					errors: { ...get().errors, creating: error }
				})
				return null
			}
		},

		// Методы для работы с фильтрами пользовательских шаблонов
		setUserSearch: search => {
			set({
				userFilters: { ...get().userFilters, search }
			})
		},

		setUserTags: tags => {
			set({
				userFilters: { ...get().userFilters, tags }
			})
			get().fetchUserTemplates()
		},

		setUserSortBy: sortBy => {
			set({
				userFilters: { ...get().userFilters, sortBy }
			})
			get().fetchUserTemplates()
		},

		setUserSortOrder: sortOrder => {
			set({
				userFilters: { ...get().userFilters, sortOrder }
			})
			get().fetchUserTemplates()
		},

		resetUserFilters: () => {
			set({
				userFilters: {
					search: '',
					tags: [],
					sortBy: 'createdAt',
					sortOrder: 'desc'
				}
			})
			get().fetchUserTemplates()
		},

		// Методы для работы с фильтрами системных шаблонов
		setLibrarySearch: search => {
			set({
				libraryFilters: { ...get().libraryFilters, search }
			})
		},

		setLibraryTags: tags => {
			set({
				libraryFilters: { ...get().libraryFilters, tags }
			})
			get().fetchLibraryTemplates()
		},

		setLibrarySortBy: sortBy => {
			set({
				libraryFilters: { ...get().libraryFilters, sortBy }
			})
			get().fetchLibraryTemplates()
		},

		setLibrarySortOrder: sortOrder => {
			set({
				libraryFilters: { ...get().libraryFilters, sortOrder }
			})
			get().fetchLibraryTemplates()
		},

		resetLibraryFilters: () => {
			set({
				libraryFilters: {
					search: '',
					tags: [],
					sortBy: 'createdAt',
					sortOrder: 'desc'
				}
			})
			get().fetchLibraryTemplates()
		},

		// Детальная информация о шаблоне
		fetchTemplateDetail: async (id: string) => {
			set({
				loading: { ...get().loading, templateDetail: true },
				errors: { ...get().errors, templateDetail: null }
			})

			try {
				const data = await getTemplate(id)
				set({ selectedTemplate: data })
			} catch (error) {
				set({
					errors: {
						...get().errors,
						templateDetail: 'Ошибка при загрузке шаблона'
					}
				})
				console.error('Ошибка при загрузке шаблона:', error)
			} finally {
				set({ loading: { ...get().loading, templateDetail: false } })
			}
		},

		// Предпросмотр шаблона
		fetchTemplatePreview: async (id: string) => {
			set({
				loading: { ...get().loading, preview: true },
				errors: { ...get().errors, preview: null }
			})

			try {
				const data = await getTemplatePreview(id)
				set({ previewTemplate: data })
			} catch (error) {
				set({
					errors: {
						...get().errors,
						preview: 'Ошибка при загрузке предпросмотра'
					}
				})
				console.error('Ошибка при загрузке предпросмотра:', error)
			} finally {
				set({ loading: { ...get().loading, preview: false } })
			}
		},

		// Операции с шаблонами
		toggleFavorite: async (id: string) => {
			set({
				loading: { ...get().loading, toggleFavorite: true },
				errors: { ...get().errors, toggleFavorite: null }
			})

			try {
				// Определяем тип шаблона перед операцией
				const templateType = get().determineTemplateType(id)

				await apiToggleFavorite(id)

				// Обновляем только тот раздел, к которому принадлежит шаблон
				if (templateType === 'user') {
					get().fetchUserTemplates()
				} else if (templateType === 'library') {
					get().fetchLibraryTemplates()
				} else {
					// Если тип не определен, обновляем оба раздела для надежности
					get().fetchAllTemplates()
				}
			} catch (error) {
				set({
					errors: {
						...get().errors,
						toggleFavorite: 'Ошибка при изменении статуса избранного'
					}
				})
				console.error('Ошибка при изменении статуса избранного:', error)
			} finally {
				set({ loading: { ...get().loading, toggleFavorite: false } })
			}
		},

		duplicateTemplate: async (id: string) => {
			set({
				loading: { ...get().loading, duplicating: true },
				errors: { ...get().errors, duplicating: null }
			})

			try {
				const newTemplate = await apiDuplicateTemplate(id)
				get().fetchUserTemplates()
				return newTemplate
			} catch (error) {
				set({
					errors: {
						...get().errors,
						duplicating: 'Ошибка при дублировании шаблона'
					}
				})
				console.error('Ошибка при дублировании шаблона:', error)
				return null
			} finally {
				set({ loading: { ...get().loading, duplicating: false } })
			}
		},

		deleteTemplate: async (id: string) => {
			set({
				loading: { ...get().loading, deleting: true },
				errors: { ...get().errors, deleting: null }
			})

			try {
				await apiDeleteTemplate(id)

				get().fetchUserTemplates()

				get().closeDeleteConfirmModal()
			} catch (error) {
				set({
					errors: {
						...get().errors,
						deleting: 'Ошибка при удалении шаблона'
					}
				})
				console.error('Ошибка при удалении шаблона:', error)
			} finally {
				set({ loading: { ...get().loading, deleting: false } })
			}
		},

		sendTestEmail: async (id: string, data: SendTestEmailDto) => {
			set({
				loading: { ...get().loading, sendingTest: true },
				errors: { ...get().errors, sendingTest: null }
			})

			try {
				await apiSendTestEmail(id, data)
				// После отправки закрываем модальное окно
				get().closeSendTestModal()
			} catch (error) {
				set({
					errors: {
						...get().errors,
						sendingTest: 'Ошибка при отправке тестового письма'
					}
				})
				console.error('Ошибка при отправке тестового письма:', error)
			} finally {
				set({ loading: { ...get().loading, sendingTest: false } })
			}
		},

		// Управление модальными окнами
		openPreviewModal: (id: string) => {
			set({
				modals: { ...get().modals, preview: true },
				operationTemplateId: id
			})
			get().fetchTemplatePreview(id)
		},

		closePreviewModal: () => {
			set({
				modals: { ...get().modals, preview: false },
				operationTemplateId: null,
				previewTemplate: null
			})
		},

		openSendTestModal: (id: string) => {
			set({
				modals: { ...get().modals, sendTest: true },
				operationTemplateId: id
			})
		},

		closeSendTestModal: () => {
			set({
				modals: { ...get().modals, sendTest: false },
				operationTemplateId: null
			})
		},

		openDeleteConfirmModal: (id: string) => {
			set({
				modals: { ...get().modals, deleteConfirm: true },
				operationTemplateId: id
			})
		},

		closeDeleteConfirmModal: () => {
			set({
				modals: { ...get().modals, deleteConfirm: false },
				operationTemplateId: null
			})
		}
	}))

// Создание контекста для стора
export const { Provider: TemplatesProvider, useStore: useTemplatesStore } =
	createStoreContext(createTemplatesStore)
