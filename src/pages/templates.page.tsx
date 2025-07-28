import { Loader } from '@consta/uikit/Loader'
import { Text } from '@consta/uikit/Text'
import { useEffect } from 'react'

import {
	DeleteTemplateModal,
	PreviewTemplateModal,
	SendTestEmailModal,
	TemplatesGrid,
	TemplatesProvider,
	useTemplatesStore
} from '@/entities/Templates'

const TemplatesContent = () => {
	const { userTemplatesData, libraryTemplatesData, loading, errors, fetchAllTemplates } =
		useTemplatesStore()

	useEffect(() => {
		fetchAllTemplates()
	}, [fetchAllTemplates])

	if (
		(loading.userTemplates && !userTemplatesData) ||
		(loading.libraryTemplates && !libraryTemplatesData)
	) {
		return (
			<div className='flex h-64 items-center justify-center'>
				<Loader size='m' />
			</div>
		)
	}

	if (errors.userTemplates || errors.libraryTemplates) {
		return (
			<div className='flex h-64 items-center justify-center'>
				<Text view='alert' size='l'>
					{errors.userTemplates || errors.libraryTemplates}
				</Text>
			</div>
		)
	}

	const allUserTemplates = userTemplatesData
		? [...userTemplatesData.favoriteTemplates, ...userTemplatesData.templates]
		: []

	const allLibraryTemplates = libraryTemplatesData
		? [...libraryTemplatesData.favoriteTemplates, ...libraryTemplatesData.templates]
		: []

	return (
		<div className='p-3'>
			<Text view='primary' size='2xl' weight='bold' className='mb-4'>
				Шаблоны писем
			</Text>

			<TemplatesGrid
				title='Мои шаблоны'
				templates={allUserTemplates}
				isLoading={loading.userTemplates && !!userTemplatesData}
				emptyMessage='У вас пока нет шаблонов'
				showCreateCard
			/>

			<TemplatesGrid
				title='Библиотека шаблонов'
				templates={allLibraryTemplates}
				isLoading={loading.libraryTemplates && !!libraryTemplatesData}
				emptyMessage='Нет доступных шаблонов в библиотеке'
			/>

			<DeleteTemplateModal />
			<PreviewTemplateModal />
			<SendTestEmailModal />
		</div>
	)
}

export const TemplatesPage = () => {
	return (
		<TemplatesProvider value={undefined}>
			<TemplatesContent />
		</TemplatesProvider>
	)
}
