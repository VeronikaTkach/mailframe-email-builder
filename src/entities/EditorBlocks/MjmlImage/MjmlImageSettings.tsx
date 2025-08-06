import type { IconComponent } from '@consta/icons/Icon'
import { IconAlignBlocksLeft } from '@consta/icons/IconAlignBlocksLeft'
import { IconAlignBlocksRight } from '@consta/icons/IconAlignBlocksRight'
import { IconAttach } from '@consta/icons/IconAttach'
import { IconCardsCompact } from '@consta/icons/IconCardsCompact'
import { IconEdit } from '@consta/icons/IconEdit'
import { Button } from '@consta/uikit/Button'
import { Loader } from '@consta/uikit/Loader'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useNode } from '@craftjs/core'
import React, { useRef, useState } from 'react'

import { useFileUpload } from '@/shared/lib/UploadFile'
import type { SelectedFileData } from '@/shared/types'
import { AlignButtons } from '@/shared/ui/AlignButtons/AlignButtons'
import type { AlignOption } from '@/shared/ui/AlignButtons/alignOptions.types'
import { PaddingsControl } from '@/shared/ui/PaddingControl'
import { StepperField } from '@/shared/ui/StepperField'

import type { MjmlImageProps } from './MjmlImage.types'

interface MjmlImageSettingsProps {
	startFileSelection?: (callback: (file: SelectedFileData) => void) => void
	formatFileSize?: (bytes: number) => string
}

const DEFAULT_IMAGE =
	'https://steamuserimages-a.akamaihd.net/ugc/2079019457927111911/45068F1A462AF6EB757ADABDD621AB5FDE49E38E/?imw=512&imh=512&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true'

const alignOptions: AlignOption[] = [
	{ Icon: IconAlignBlocksLeft as IconComponent, value: 'left' },
	{ Icon: IconCardsCompact as IconComponent, value: 'center' },
	{ Icon: IconAlignBlocksRight as IconComponent, value: 'right' }
]

export const MjmlImageSettings: React.FC<MjmlImageSettingsProps> = ({
	startFileSelection,
	formatFileSize
}) => {
	const [showModal, setShowModal] = useState(false)
	const [isDragging, setIsDragging] = useState(false)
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

	const fileInputRef = useRef<HTMLInputElement>(null)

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
		if (startFileSelection) {
			startFileSelection(file => {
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
		} else {
			alert('Функция выбора файла не подключена')
		}
	}

	const handleRemoveImage = () => {
		setProp((props: MjmlImageProps) => {
			props.src = DEFAULT_IMAGE
			props.alt = ''
			props.fileDetails = undefined
		})
	}

	// Загрузка с компьютера
	const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0]
		if (file) {
			handleFileUpload(file)
		}
	}

	const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
		event.preventDefault()
		setIsDragging(false)
		const file = event.dataTransfer.files?.[0]
		if (file) {
			handleFileUpload(file)
		}
	}

	const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
		event.preventDefault()
	}

	const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
		event.preventDefault()
		setIsDragging(true)
	}

	const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
		event.preventDefault()
		setIsDragging(false)
	}

	// Первоначальная панель выбора изображения
	const isDefaultImage = !src || src === DEFAULT_IMAGE

	if (isDefaultImage) {
		const dropzoneClassName = `relative flex flex-col items-center rounded-lg border border-dashed p-6 text-center transition-colors ${
			isDragging ? 'border-green-500 bg-green-50' : 'border-blue-300'
		}`

		return (
			<div
				className={dropzoneClassName}
				onDrop={handleDrop}
				onDragOver={handleDragOver}
				onDragEnter={handleDragEnter}
				onDragLeave={handleDragLeave}
			>
				{isLoading && (
					<div className='absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-white/80'>
						<Loader />
					</div>
				)}
				<div className='pointer-events-none'>
					<IconAttach size='m' view='secondary' className='mb-3' />
					<Text size='m' view='secondary' weight='light' className='mb-2 font-medium'>
						Перетащите сюда файл для загрузки
					</Text>
					<Text size='s' view='secondary' weight='light' className='mb-4'>
						Поддерживаемые форматы: PNG, TIFF, JPG. До 1,5 Мб.
					</Text>
				</div>
				<div className='flex w-full flex-col gap-2'>
					<Button
						view='primary'
						label='Из библиотеки'
						size='m'
						onClick={handleSelectFromLibrary}
						disabled={isLoading}
					/>
					<Button
						view='secondary'
						label='С компьютера'
						size='m'
						onClick={() => fileInputRef.current?.click()}
						disabled={isLoading}
					/>
					<input
						type='file'
						accept='image/png,image/jpeg,image/jpg,image/tiff'
						style={{ display: 'none' }}
						ref={fileInputRef}
						onChange={handleFileChange}
					/>
				</div>
			</div>
		)
	}

	// Основные настройки картинки
	return (
		<div>
			{/* Превью + сброс */}
			<div className='relative mb-4 flex justify-center'>
				{/* Всё содержимое превью (картинка + карандаш) */}
				<div className='relative'>
					<img
						src={src}
						alt={alt}
						className='max-h-[200px] max-w-[272px] rounded border border-dashed border-blue-300 p-[20px]'
						style={{
							objectFit: 'contain',
							background: '#ECF1F4'
						}}
					/>
					{/* Карандаш */}
					<Button
						view='ghost'
						size='s'
						iconLeft={IconEdit}
						className='!absolute !top-2 !right-2'
						onClick={() => setShowModal(true)}
						title='Заменить изображение'
						onlyIcon
					/>
					{/* Blur-оверлей поверх всего превью */}
					{showModal && (
						<div className='absolute inset-0 z-10 rounded bg-black/20 backdrop-blur-[6px] transition' />
					)}
					{/* Модалка над оверлеем */}
					{showModal && (
						<div className='absolute inset-0 z-20 flex flex-col items-center justify-center'>
							<div className='flex flex-col items-center gap-3 rounded-lg bg-transparent px-6 py-4'>
								<Button
									label='Заменить'
									view='primary'
									size='s'
									className='mb-2 w-[92px]'
									onClick={() => {
										setShowModal(false)
										handleSelectFromLibrary()
									}}
								/>
								<Button
									label='Удалить'
									view='secondary'
									size='s'
									className='w-[92px]'
									onClick={() => {
										setShowModal(false)
										handleRemoveImage()
									}}
								/>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Параметры изображения */}
			{fileDetails && formatFileSize && (
				<div className='mb-2'>
					<Text view='primary' size='s' weight='light' className='text-xs text-gray-500'>
						Параметры изображения
					</Text>
					<Text view='secondary' size='s' weight='light' className='truncate text-xs text-gray-500'>
						{fileDetails.name}
					</Text>
					<div className='flex justify-between'>
						<Text view='secondary' size='s' weight='light' className='text-xs text-gray-500'>
							{fileDetails.width && fileDetails.height
								? `${fileDetails.width} × ${fileDetails.height} px`
								: ''}
						</Text>
						<Text view='secondary' size='s' weight='light' className='text-xs text-gray-500'>
							{formatFileSize(fileDetails.size)}
						</Text>
					</div>
				</div>
			)}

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
