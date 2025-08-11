import type { IconComponent } from '@consta/icons/Icon'
import { IconAlignBlocksLeft } from '@consta/icons/IconAlignBlocksLeft'
import { IconAlignBlocksRight } from '@consta/icons/IconAlignBlocksRight'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useNode } from '@craftjs/core'
import React from 'react'

import { useFileUpload } from '@/shared/lib/UploadFile'
import { startFileSelectionHelper } from '@/shared/lib/startFileSelectionHelper'
import type { SelectedFileData } from '@/shared/types'
import { AlignButtons } from '@/shared/ui/AlignButtons/AlignButtons'
import type { AlignOption } from '@/shared/ui/AlignButtons/alignOptions.types'
import { ImagePreviewWithActions } from '@/shared/ui/ImagePreviewWithActions'
import { ImageUpload } from '@/shared/ui/ImageUpload'
import { PaddingsControl } from '@/shared/ui/PaddingControl'
import { StepperField } from '@/shared/ui/StepperField'

import type { MjmlImageProps } from './MjmlImage.types'
import { IconAlignBlocksMid } from '@/shared'

interface MjmlImageSettingsProps {
	startFileSelection?: (callback: (file: SelectedFileData) => void) => void
	formatFileSize?: (bytes: number) => string
}

const DEFAULT_IMAGE =
	'https://steamuserimages-a.akamaihd.net/ugc/2079019457927111911/45068F1A462AF6EB757ADABDD621AB5FDE49E38E/?imw=512&imh=512&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true'

const alignOptions: AlignOption[] = [
	{ Icon: IconAlignBlocksLeft as IconComponent, value: 'left' },
	{ Icon: IconAlignBlocksMid as IconComponent, value: 'center' },
	{ Icon: IconAlignBlocksRight as IconComponent, value: 'right' }
]

export const MjmlImageSettings: React.FC<MjmlImageSettingsProps> = ({
	startFileSelection,
	formatFileSize
}) => {
	const { upload, isLoading } = useFileUpload()
	const {
		actions: { setProp },
		src,
		alt,
		width,
		height,
		borderRadius,
		align,
		paddingTop,
		paddingBottom,
		paddingLeft,
		paddingRight,
		href,
		fileDetails
	} = useNode<
		MjmlImageProps & {
			paddingTop: string
			paddingBottom: string
			paddingLeft: string
			paddingRight: string
		}
	>(node => ({
		src: node.data.props.src,
		alt: node.data.props.alt,
		width: node.data.props.width,
		height: node.data.props.height,
		borderRadius: node.data.props.borderRadius,
		align: node.data.props.align,
		paddingTop: node.data.props.paddingTop,
		paddingBottom: node.data.props.paddingBottom,
		paddingLeft: node.data.props.paddingLeft,
		paddingRight: node.data.props.paddingRight,
		href: node.data.props.href,
		fileDetails: node.data.props.fileDetails
	}))

	const handleFileUpload = async (file: File) => {
		const uploadedFile = await upload(file)
		if (uploadedFile) {
			setProp((props: MjmlImageProps) => {
				props.src = uploadedFile.url
				props.alt = uploadedFile.name
				props.width = '200px'
				props.height = 'auto'
				props.fileDetails = {
					name: uploadedFile.name,
					size: uploadedFile.size,
					width: uploadedFile.metadata?.width || 0,
					height: uploadedFile.metadata?.height || 0
				}
			})
		}
	}

	// Выбор из библиотеки
	const handleSelectFromLibrary = () => {
		startFileSelectionHelper(startFileSelection, file => {
			setProp((props: MjmlImageProps) => {
				props.src = file.url
				props.alt = file.name
				props.width = '200px'
				props.height = 'auto'
				props.fileDetails = {
					name: file.name,
					size: file.size,
					width: file.width || 0,
					height: file.height || 0
				}
			})
		})
	}

	const handleRemoveImage = () => {
		setProp((props: MjmlImageProps) => {
			props.src = DEFAULT_IMAGE
			props.alt = ''
			props.fileDetails = undefined
		})
	}

	// Первоначальная панель выбора изображения
	const isDefaultImage = !src || src === DEFAULT_IMAGE

	if (isDefaultImage) {
		return (
			<ImageUpload
				onFileSelect={handleFileUpload}
				onLibrarySelect={handleSelectFromLibrary}
				isLoading={isLoading}
			/>
		)
	}

	// Основные настройки картинки
	return (
		<div>
			<ImagePreviewWithActions
				src={src}
				alt={alt}
				onReplace={handleSelectFromLibrary}
				onDelete={handleRemoveImage}
				fileDetails={fileDetails}
				formatFileSize={formatFileSize}
			/>

			{/* URL (disabled, для копирования/просмотра) */}
			<div className='mb-3'>
				<Text view='primary' size='s' className='mb-2 block' required>
					URL
				</Text>
				<TextField
					value={href}
					size='s'
					view='default'
					onChange={value => setProp((props: MjmlImageProps) => (props.href = value || ''), 500)}
					className='consta-gray-placeholder w-full'
					placeholder='Введите ссылку'
				/>
			</div>

			{/* Размеры */}
			<div className='mb-3'>
				<Text view='primary' size='s' className='mb-2 block'>
					Размер картинки
				</Text>
				<div className='flex justify-between'>
					<StepperField
						label='Ширина'
						value={width === 'auto' ? '' : String(width).replace(/px$/, '')}
						onChange={n =>
							setProp((props: MjmlImageProps) => (props.width = n ? `${n}px` : 'auto'))
						}
						placeholder='auto'
					/>
					<StepperField
						label='Высота'
						value={height === 'auto' ? '' : String(height).replace(/px$/, '')}
						onChange={n =>
							setProp((props: MjmlImageProps) => (props.height = n ? `${n}px` : 'auto'))
						}
						placeholder='auto'
					/>
				</div>
			</div>

			{/* Радиус скругления */}
			<div className='mb-3 flex items-center justify-between'>
				<Text view='primary' size='s' className='mb-2 block'>
					Радиус скругления
				</Text>
				<StepperField
					label=''
					value={borderRadius === 'auto' ? '' : String(borderRadius).replace(/px$/, '')}
					onChange={n =>
						setProp((props: MjmlImageProps) => (props.borderRadius = n ? `${n}px` : 'auto'))
					}
				/>
			</div>

			{/* Выравнивание */}
			<div className='mb-3 flex items-center justify-between'>
				<Text view='primary' size='s' className='mb-2 block'>
					Выравнивание
				</Text>{' '}
				<AlignButtons
					options={alignOptions}
					value={align}
					onChange={newAlign => setProp((props: MjmlImageProps) => (props.align = newAlign))}
				/>
			</div>

			{/* Внешние отступы */}
			<PaddingsControl
				value={{
					paddingTop,
					paddingRight,
					paddingBottom,
					paddingLeft
				}}
				onChange={paddings => {
					setProp((p: MjmlImageProps) => {
						p.paddingTop = paddings.paddingTop
						p.paddingRight = paddings.paddingRight
						p.paddingBottom = paddings.paddingBottom
						p.paddingLeft = paddings.paddingLeft
					})
				}}
			/>
		</div>
	)
}
