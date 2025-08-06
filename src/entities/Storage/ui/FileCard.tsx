import { Text } from '@consta/uikit/Text'
import { Star } from 'lucide-react'
import { useState } from 'react'

import type { StorageFile } from '../api'
import { formatFileSize, getExtensionFromMimeType } from '../model/utils'

import { FileTypeIcon } from './FileTypeIcon'

interface FileCardProps {
	file: StorageFile
	onClick?: (file: StorageFile) => void
	onSelect?: (file: StorageFile) => void
	isSelected?: boolean
}

export const FileCard = ({ file, onClick, onSelect, isSelected = false }: FileCardProps) => {
	const [isHovered, setIsHovered] = useState(false)

	const handleClick = () => {
		if (onClick) onClick(file)
	}

	const handleSelect = (e: React.MouseEvent) => {
		e.stopPropagation()
		if (onSelect) onSelect(file)
	}

	const fileExtension = getExtensionFromMimeType(file.mimeType)

	return (
		<div
			className={`flex h-full flex-col rounded-md border p-2 transition-all ${
				isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
			}`}
			onClick={handleClick}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			{/* Превью или иконка файла */}
			<div className='relative mb-2 flex h-[120px] items-center justify-center overflow-hidden rounded bg-gray-100'>
				{file.isImage && file.thumbnailUrl ? (
					<img
						src={file.thumbnailUrl || file.url}
						alt={file.name}
						className='h-full w-full object-contain'
					/>
				) : (
					<FileTypeIcon mimeType={file.mimeType} size={48} />
				)}

				{/* Чекбокс для выбора (показывается при наведении или если выбран) */}
				{(isHovered || isSelected) && (
					<div
						className='absolute top-2 right-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded border border-gray-400 bg-white'
						onClick={handleSelect}
					>
						{isSelected && <div className='h-3 w-3 rounded-sm bg-blue-500'></div>}
					</div>
				)}

				{/* Иконка избранного */}
				{file.isFavorite && (
					<div className='absolute top-2 left-2'>
						<Star size={16} fill='#FFD700' color='#FFD700' />
					</div>
				)}
			</div>

			{/* Информация о файле */}
			<div className='flex flex-1 flex-col'>
				<div className='flex items-center justify-between'>
					<Text size='s' truncate className='font-medium'>
						{file.name}
					</Text>
					<Text size='xs' view='secondary'>
						{fileExtension}
					</Text>
				</div>
				<div className='mt-1 flex items-center justify-between'>
					<Text size='xs' view='secondary'>
						{file.metadata?.width}x{file.metadata?.height}px
					</Text>
					<Text size='xs' view='secondary'>
						{formatFileSize(file.size)}
					</Text>
				</div>
			</div>
		</div>
	)
}
