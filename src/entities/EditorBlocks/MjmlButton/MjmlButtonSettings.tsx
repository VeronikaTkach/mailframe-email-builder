import type { IconComponent } from '@consta/icons/Icon'
import { IconAlignBlocksLeft } from '@consta/icons/IconAlignBlocksLeft'
import { IconAlignBlocksRight } from '@consta/icons/IconAlignBlocksRight'
import { IconCardsCompact } from '@consta/icons/IconCardsCompact'
import { Text as CUIText } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useNode } from '@craftjs/core'
import React from 'react'

import { AlignButtons } from '@/shared/ui/AlignButtons/AlignButtons'
import type { AlignOption } from '@/shared/ui/AlignButtons/alignOptions.types'
import { PaddingsControl } from '@/shared/ui/PaddingControl'
import { StepperField } from '@/shared/ui/StepperField'

import type { MjmlButtonProps } from './MjmlButton.types'

export const MjmlButtonSettings: React.FC = () => {
	const {
		actions: { setProp },
		props
	} = useNode(node => ({
		props: node.data.props
	}))

	const [widthInput, setWidthInput] = React.useState(
		props.width === 'auto' ? '' : String(props.width || '').replace(/px$/, '')
	)
	const [heightInput, setHeightInput] = React.useState(
		props.height === 'auto' ? '' : String(props.height || '').replace(/px$/, '')
	)

	const alignOptions: AlignOption[] = [
		{ Icon: IconAlignBlocksLeft as IconComponent, value: 'left' },
		{ Icon: IconCardsCompact as IconComponent, value: 'center' },
		{ Icon: IconAlignBlocksRight as IconComponent, value: 'right' }
	]

	return (
		<div className='space-y-4'>
			{/* Текст кнопки */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' view='primary' weight='light' className='w-[150px] truncate'>
					Текст кнопки
				</CUIText>
				<TextField
					value={props.text}
					onChange={value => setProp((p: MjmlButtonProps) => (p.text = value || ''))}
					size='s'
					view='clear'
					className='rounded-lg bg-[#F3F5F7] pl-[15px]'
				/>
			</div>

			{/* URL */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' view='primary' weight='light' className='w-[80px] truncate'>
					URL <span className='text-red-500'>*</span>
				</CUIText>
				<TextField
					value={props.url}
					onChange={value => setProp((p: MjmlButtonProps) => (p.url = value || ''))}
					size='s'
					view='clear'
					className='rounded-lg bg-[#F3F5F7] pl-[15px]'
					placeholder='Введите ссылку'
				/>
			</div>

			{/* Цвет текста */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' view='primary' weight='light' className='w-[100px] truncate'>
					Цвет текста
				</CUIText>
				<div className='flex items-center gap-2 rounded-lg bg-[#F3F5F7] px-3 py-2'>
					<input
						type='color'
						value={props.color || '#ffffff'}
						onChange={e => setProp((p: MjmlButtonProps) => (p.color = e.target.value))}
						className='h-6 w-6 rounded border-none bg-transparent p-0'
					/>
					<input
						type='text'
						readOnly
						value={props.color || '#ffffff'}
						className='w-20 border-none bg-transparent text-sm font-light text-[#23272F] focus:outline-none'
					/>
				</div>
			</div>

			{/* Цвет фона */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' view='primary' weight='light' className='w-[80px] truncate'>
					Цвет фона
				</CUIText>
				<div className='flex items-center gap-2 rounded-lg bg-[#F3F5F7] px-3 py-2'>
					<input
						type='color'
						value={props.backgroundColor || '#007bff'}
						onChange={e => setProp((p: MjmlButtonProps) => (p.backgroundColor = e.target.value))}
						className='h-6 w-6 rounded border-none bg-transparent p-0'
					/>
					<input
						type='text'
						readOnly
						value={props.backgroundColor || '#007bff'}
						className='w-20 border-none bg-transparent text-sm font-light text-[#23272F] focus:outline-none'
					/>
				</div>
			</div>

			{/* Скругление углов */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' view='primary' weight='light' className='w-[160px] truncate'>
					Скругление углов
				</CUIText>
				<StepperField
					value={String(props.borderRadius || '0').replace(/px$/, '')}
					onChange={n => setProp((p: MjmlButtonProps) => (p.borderRadius = `${n}px`))}
				/>
			</div>

			{/* Размер кнопки */}
			<div className='space-y-3'>
				<CUIText size='s' view='primary' weight='light' className='w-[160px] truncate'>
					Размер кнопки
				</CUIText>
				<div className='flex items-center justify-between'>
					<div className='flex flex-col items-start gap-2'>
						<CUIText size='xs' view='primary' weight='light' className='truncate'>
							Ширина
						</CUIText>
						<StepperField
							value={widthInput}
							onChange={n => {
								setWidthInput(String(n))
								setProp((p: MjmlButtonProps) => (p.width = n ? `${n}px` : 'auto'))
							}}
							placeholder='auto'
						/>
					</div>
					<div className='flex flex-col items-start gap-2'>
						<CUIText size='xs' view='primary' weight='light' className='truncate'>
							Высота
						</CUIText>
						<StepperField
							value={heightInput}
							onChange={n => {
								setHeightInput(String(n))
								setProp((p: MjmlButtonProps) => (p.height = n ? `${n}px` : 'auto'))
							}}
							placeholder='auto'
						/>
					</div>
				</div>
			</div>

			{/* Выравнивание */}
			<div className='flex justify-between gap-2'>
				<CUIText size='s' view='primary' weight='light' className='truncate'>
					Выравнивание
				</CUIText>
				<AlignButtons
					options={alignOptions}
					value={props.align}
					onChange={newValue =>
						setProp((p: MjmlButtonProps) => {
							p.align = newValue
						})
					}
				/>
			</div>

			{/* Внешние отступы */}
			<PaddingsControl
				value={{
					paddingTop: props.paddingTop,
					paddingRight: props.paddingRight,
					paddingBottom: props.paddingBottom,
					paddingLeft: props.paddingLeft
				}}
				onChange={paddings => {
					setProp((p: MjmlButtonProps) => {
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
