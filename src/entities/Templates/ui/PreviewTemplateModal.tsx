import { Badge } from '@consta/uikit/Badge'
import { Loader } from '@consta/uikit/Loader'
import { Modal } from '@consta/uikit/Modal'
import { Text } from '@consta/uikit/Text'

import { useTemplatesStore } from '../model/templates.store'

export const PreviewTemplateModal = () => {
	const { modals, previewTemplate, closePreviewModal, loading, errors } = useTemplatesStore()

	return (
		<Modal
			isOpen={modals.preview}
			onClickOutside={closePreviewModal}
			onEsc={closePreviewModal}
			hasOverlay
			className='w-full max-w-6xl'
		>
			<div className='flex h-[80vh] flex-col'>
				<div className='border-b p-4'>
					<Text as='h3' size='l' view='primary' weight='bold'>
						{previewTemplate?.name || 'Загрузка...'}
					</Text>
				</div>

				<div className='grid h-full grid-cols-1 md:grid-cols-3'>
					{/* Левая панель с информацией */}
					<div className='col-span-1 h-full overflow-y-auto border-r p-4'>
						{loading.preview && (
							<div className='flex h-full items-center justify-center'>
								<Loader />
							</div>
						)}
						{errors.preview && (
							<div className='flex h-full items-center justify-center'>
								<Text view='alert'>{errors.preview}</Text>
							</div>
						)}
						{previewTemplate && (
							<div>
								<div className='mb-4'>
									<Text view='secondary' size='s' className='mb-1'>
										ID шаблона
									</Text>
									<Text view='primary' size='m' weight='bold'>
										{previewTemplate.id}
									</Text>
								</div>
								<div className='mb-4'>
									<Text view='secondary' size='s' className='mb-1'>
										Теги
									</Text>
									<div className='flex flex-wrap gap-1'>
										{previewTemplate.tags.map(tag => (
											<Badge key={tag.id} label={tag.name} status='normal' />
										))}
									</div>
								</div>
								<div className='mb-4'>
									<Text view='secondary' size='s' className='mb-1'>
										Дата создания
									</Text>
									<Text view='primary' size='m'>
										{new Date(previewTemplate.createdAt).toLocaleString()}
									</Text>
								</div>
								<div className='mb-4'>
									<Text view='secondary' size='s' className='mb-1'>
										Последнее обновление
									</Text>
									<Text view='primary' size='m'>
										{new Date(previewTemplate.updatedAt).toLocaleString()}
									</Text>
								</div>
							</div>
						)}
					</div>

					{/* Правая панель с картинкой */}
					<div className='col-span-2 flex h-full items-center justify-center bg-gray-50 p-4'>
						{previewTemplate?.previewUrl ? (
							<img
								src={previewTemplate.previewUrl + '?v=' + Date.now()}
								alt={previewTemplate.name}
								className='max-h-full max-w-full object-contain'
							/>
						) : (
							<Text view='ghost'>Превью недоступно</Text>
						)}
					</div>
				</div>
			</div>
		</Modal>
	)
}
