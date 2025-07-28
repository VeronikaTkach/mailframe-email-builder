import { Loader } from '@consta/uikit/Loader'
import { Text } from '@consta/uikit/Text'

import { type TemplateListItemDto } from '../api'

import { CreateTemplateCard } from './CreateTemplateCard'
import { TemplateCard } from './TemplateCard'

interface TemplatesGridProps {
	title: string
	templates: TemplateListItemDto[]
	isLoading: boolean
	emptyMessage: string
	showCreateCard?: boolean
}

export const TemplatesGrid = ({
	title,
	templates,
	isLoading,
	emptyMessage,
	showCreateCard = false
}: TemplatesGridProps) => {
	return (
		<section className='mb-8'>
			<Text view='secondary' size='l' weight='bold' className='mb-3'>
				{title}
			</Text>
			{isLoading && (
				<div className='mb-2 flex items-center'>
					<Loader size='xs' />
					<Text view='secondary' size='s' className='ml-2'>
						Обновление...
					</Text>
				</div>
			)}
			<div className='grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'>
				{showCreateCard && (
					<div className='h-full'>
						<CreateTemplateCard />
					</div>
				)}
				{templates.map(template => (
					<div key={template.id} className='h-full'>
						<TemplateCard template={template} />
					</div>
				))}
			</div>
			{templates.length === 0 && !showCreateCard && !isLoading && (
				<div className='py-6 text-center'>
					<Text view='secondary' size='l'>
						{emptyMessage}
					</Text>
				</div>
			)}
		</section>
	)
}
