import { IconEdit } from '@consta/icons/IconEdit'
import { Button } from '@consta/uikit/Button'
import { Text } from '@consta/uikit/Text'
import React, { useState } from 'react'

interface FileDetails {
	name?: string
	size?: number
	width?: number
	height?: number
}

interface ImagePreviewWithActionsProps {
	src: string
	alt?: string
	onReplace: () => void
	onDelete: () => void
	previewClassName?: string
	fileDetails?: FileDetails
	formatFileSize?: (bytes: number) => string
	replaceButtonText?: string
	deleteButtonText?: string
	disableActions?: boolean
}

export const ImagePreviewWithActions: React.FC<ImagePreviewWithActionsProps> = ({
	src,
	alt,
	onReplace,
	onDelete,
	previewClassName = '',
	fileDetails,
	formatFileSize = bytes => {
		if (bytes < 1024) return bytes + ' B'
		else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB'
		else return (bytes / 1048576).toFixed(1) + ' MB'
	},
	replaceButtonText = 'Заменить',
	deleteButtonText = 'Удалить',
	disableActions = false
}) => {
	const [showModal, setShowModal] = useState(false)

	return (
		<>
			<div className='relative mb-4 flex justify-center'>
				<div className='relative'>
					<img
						src={src}
						alt={alt}
						className={`max-h-[200px] max-w-[272px] rounded border border-dashed border-blue-300 bg-[#ECF1F4] p-[20px] ${previewClassName}`}
						style={{ objectFit: 'contain' }}
					/>
					{/* Карандаш */}
					{!disableActions && (
						<Button
							view='ghost'
							size='s'
							iconLeft={IconEdit}
							className='!absolute !top-2 !right-2'
							onClick={() => setShowModal(true)}
							title='Заменить изображение'
							onlyIcon
						/>
					)}
					{/* Blur-оверлей */}
					{showModal && (
						<div className='absolute inset-0 z-10 rounded bg-black/20 backdrop-blur-[6px] transition' />
					)}
					{/* Модалка действий */}
					{showModal && (
						<div className='absolute inset-0 z-20 flex flex-col items-center justify-center'>
							<div className='flex flex-col items-center gap-3 rounded-lg bg-transparent px-6 py-4'>
								<Button
									label={replaceButtonText}
									view='primary'
									size='s'
									className='mb-2 w-[92px]'
									onClick={() => {
										setShowModal(false)
										onReplace()
									}}
								/>
								<Button
									label={deleteButtonText}
									view='secondary'
									size='s'
									className='w-[92px]'
									onClick={() => {
										setShowModal(false)
										onDelete()
									}}
								/>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Отображение метаданных файла */}
			{fileDetails && (
				<div className='mb-2'>
					<Text view='primary' size='s' weight='light' className='text-xs text-gray-500'>
						Параметры изображения
					</Text>
					{fileDetails.name && (
						<Text
							view='secondary'
							size='s'
							weight='light'
							className='truncate text-xs text-gray-500'
						>
							{fileDetails.name}
						</Text>
					)}
					<div className='flex justify-between'>
						{fileDetails.width && fileDetails.height && (
							<Text view='secondary' size='s' weight='light' className='text-xs text-gray-500'>
								{`${fileDetails.width} × ${fileDetails.height} px`}
							</Text>
						)}
						{fileDetails.size && (
							<Text view='secondary' size='s' weight='light' className='text-xs text-gray-500'>
								{formatFileSize(fileDetails.size)}
							</Text>
						)}
					</div>
				</div>
			)}
		</>
	)
}
