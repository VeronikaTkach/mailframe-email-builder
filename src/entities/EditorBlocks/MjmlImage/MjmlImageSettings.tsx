import type { IconComponent } from '@consta/icons/Icon'
import { IconAlignBlocksLeft } from '@consta/icons/IconAlignBlocksLeft'
import { IconAlignBlocksRight } from '@consta/icons/IconAlignBlocksRight'
import { IconAttach } from '@consta/icons/IconAttach'
import { IconCardsCompact } from '@consta/icons/IconCardsCompact'
import { IconEdit } from '@consta/icons/IconEdit'
import { Button } from '@consta/uikit/Button'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useNode } from '@craftjs/core'
import React, { useRef, useState } from 'react'

import { AlignButtons } from '@/shared/ui/AlignButtons/AlignButtons'
import type { AlignOption } from '@/shared/ui/AlignButtons/alignOptions.types'
import { PaddingsControl } from '@/shared/ui/PaddingControl'
import { StepperField } from '@/shared/ui/StepperField'

import type { MjmlImageProps } from './MjmlImage.types'

const DEFAULT_IMAGE =
	'https://steamuserimages-a.akamaihd.net/ugc/2079019457927111911/45068F1A462AF6EB757ADABDD621AB5FDE49E38E/?imw=512&imh=512&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true'

const alignOptions: AlignOption[] = [
	{ Icon: IconAlignBlocksLeft as IconComponent, value: 'left' },
	{ Icon: IconCardsCompact as IconComponent, value: 'center' },
	{ Icon: IconAlignBlocksRight as IconComponent, value: 'right' }
]

export const MjmlImageSettings: React.FC = () => {
	const [showModal, setShowModal] = useState(false)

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
		href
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
		paddingRight: node.data.props.paddingRight
	}))

	const fileInputRef = useRef<HTMLInputElement>(null)

	// Загрузка с компьютера
	const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0]
		if (file) {
			const reader = new FileReader()
			reader.onload = e => {
				setProp((props: MjmlImageProps) => {
					props.src = e.target?.result as string
				})
			}
			reader.readAsDataURL(file)
		}
	}

	// Функция изменения числовых значений (width, height, borderRadius и margin)
	const handleNumberChange = (key: string, increment: number, fallback = '0px') => {
		setProp((props: any) => {
			const current = parseInt(props[key], 10) || 0
			let next = current + increment
			if (next < 0) next = 0
			props[key] = `${next}px`
		})
	}

	// Первоначальная панель выбора изображения
	const isDefaultImage = !src || src === DEFAULT_IMAGE

	if (isDefaultImage) {
		return (
			<div className='flex flex-col items-center rounded-lg border border-dashed border-blue-300 p-6 text-center'>
				<IconAttach size='m' view='secondary' className='mb-3' />
				<Text size='m' view='secondary' weight='light' className='mb-2 font-medium'>
					Перетащите сюда файл для загрузки
				</Text>
				<Text size='s' view='secondary' weight='light' className='mb-4'>
					Поддерживаемые форматы: PNG, TIFF, JPG. До 1,5 Мб.
				</Text>
				<div className='flex w-full flex-col gap-2'>
					<Button
						view='primary'
						label='Из библиотеки'
						size='m'
						onClick={() => alert('Выбор из библиотеки будет реализован позже')}
					/>
					<Button
						view='secondary'
						label='С компьютера'
						size='m'
						onClick={() => fileInputRef.current?.click()}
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
				<div className='relative'>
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
											alert('Заменить')
										}}
									/>
									<Button
										label='Удалить'
										view='secondary'
										size='s'
										className='w-[92px]'
										onClick={() => {
											setShowModal(false)
											alert('Удалить')
										}}
									/>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Параметры изображения — демо */}
			<div className='mb-2'>
				<Text view='primary' size='s' weight='light' className='text-xs text-gray-500'>
					Параметры изображения
				</Text>
				<Text view='secondary' size='s' weight='light' className='truncate text-xs text-gray-500'>
					myimage.png
				</Text>
				<div className='flex justify-between'>
					<Text view='secondary' size='s' weight='light' className='text-xs text-gray-500'>
						650 × 650 px
					</Text>
					<Text view='secondary' size='s' weight='light' className='text-xs text-gray-500'>
						548 кБ
					</Text>
				</div>
			</div>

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
