import { Text } from '@consta/uikit/Text'
import { useState } from 'react'

import type { StorageFolder } from '../api'

import folderIcon from './folder.svg'

interface FolderCardProps {
	folder: StorageFolder
	onClick?: (folder: StorageFolder) => void
	onSelect?: (folder: StorageFolder) => void
	isSelected?: boolean
}

export const FolderCard = ({ folder, onClick, onSelect, isSelected = false }: FolderCardProps) => {
	const [isHovered, setIsHovered] = useState(false)

	const handleClick = () => {
		if (onClick) onClick(folder)
	}

	const handleSelect = (e: React.MouseEvent) => {
		e.stopPropagation()
		if (onSelect) onSelect(folder)
	}

	return (
		<div
			className={`flex h-full flex-col rounded-md border p-2 transition-all ${
				isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
			}`}
			onClick={handleClick}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			{/* Иконка папки */}
			<div className='relative mb-2 flex h-[120px] items-center justify-center overflow-hidden rounded bg-gray-50'>
				<img src={folderIcon} alt='Folder' width={64} height={64} />

				{/* Чекбокс для выбора (показывается при наведении или если выбран) */}
				{(isHovered || isSelected) && (
					<div
						className='absolute top-2 right-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded border border-gray-400 bg-white'
						onClick={handleSelect}
					>
						{isSelected && <div className='h-3 w-3 rounded-sm bg-blue-500'></div>}
					</div>
				)}
			</div>

			{/* Информация о папке */}
			<div className='flex flex-1 flex-col'>
				<Text size='s' truncate className='font-medium'>
					{folder.name}
				</Text>

				<Text size='xs' view='secondary'>
					{folder.filesCount}{' '}
					{folder.filesCount === 1
						? 'файл'
						: folder.filesCount > 1 && folder.filesCount < 5
							? 'файла'
							: 'файлов'}
				</Text>
			</div>
		</div>
	)
}
