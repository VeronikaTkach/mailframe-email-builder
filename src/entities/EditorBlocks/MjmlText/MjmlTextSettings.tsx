import { IconAlignCenter } from '@consta/icons/IconAlignCenter'
import { IconAlignLeft } from '@consta/icons/IconAlignLeft'
import { IconAlignRight } from '@consta/icons/IconAlignRight'
import { Button } from '@consta/uikit/Button'
import { Select } from '@consta/uikit/Select'
import { Text as CUIText } from '@consta/uikit/Text'
import { useNode } from '@craftjs/core'
import React from 'react'

import { PaddingsControl, StepperField } from '@/shared/ui'

import { LinkInsert } from './LinkInsert'
import type { MjmlTextProps } from './MjmlText.types'

const textStyleOptions: {
	key: keyof Pick<MjmlTextProps, 'fontWeight' | 'fontStyle' | 'textDecoration'>
	isActive: (props: MjmlTextProps) => boolean
	toggle: (props: MjmlTextProps) => void
	label: string
}[] = [
	{
		key: 'fontWeight',
		isActive: props => props.fontWeight === 'bold',
		toggle: props => {
			props.fontWeight = props.fontWeight === 'bold' ? 'normal' : 'bold'
		},
		label: 'B'
	},
	{
		key: 'fontStyle',
		isActive: props => props.fontStyle === 'italic',
		toggle: props => {
			props.fontStyle = props.fontStyle === 'italic' ? 'normal' : 'italic'
		},
		label: 'I'
	},
	{
		key: 'textDecoration',
		isActive: props => props.textDecoration === 'underline',
		toggle: props => {
			props.textDecoration = props.textDecoration === 'underline' ? 'none' : 'underline'
		},
		label: 'U'
	}
]

export const MjmlTextSettings: React.FC = () => {
	const {
		actions: { setProp },
		props
	} = useNode(node => ({
		props: node.data.props as MjmlTextProps
	}))

	const { paddingTop, paddingRight, paddingBottom, paddingLeft } = props

	const fontOptions = [
		{ label: 'Arial', value: 'Arial' },
		{ label: 'Exo', value: 'Exo' },
		{ label: 'Fira Sans Condensed', value: 'Fira Sans Condensed' },
		{ label: 'Inter', value: 'Inter' },
		{ label: 'Open Sans Hebrew Condensed', value: 'Open Sans Hebrew Condensed' }
	]

	const alignOptions = [
		{
			icon: IconAlignLeft,
			value: 'left',
			title: 'Влево'
		},
		{
			icon: IconAlignCenter,
			value: 'center',
			title: 'По центру'
		},
		{
			icon: IconAlignRight,
			value: 'right',
			title: 'Вправо'
		}
	]

	return (
		<div className='space-y-4'>
			{/* Стиль текста */}
			<div>
				<CUIText size='s' weight='light' className='mb-4 text-gray-500'>
					Стиль текста
				</CUIText>
				<div className='flex gap-2'>
					{[
						{ tag: 'h1', label: 'H1', defaultSize: 32 },
						{ tag: 'h2', label: 'H2', defaultSize: 24 },
						{ tag: 'h3', label: 'H3', defaultSize: 18 },
						{ tag: 'h4', label: 'H4', defaultSize: 16 },
						{ tag: 'p', label: 'Aa', defaultSize: 14 }
					].map(({ tag, label, defaultSize }) => (
						<Button
							key={tag}
							view={props.tag === tag ? 'primary' : 'ghost'}
							size='xs'
							onClick={() =>
								setProp((props: { tag: string; fontSize: string }) => {
									props.tag = tag
									props.fontSize = `${defaultSize}px`
								})
							}
							label={label}
							className='!p-0'
							style={{ width: '32px', height: '32px' }}
						/>
					))}
				</div>
			</div>
			{/* ВСТАВКА ССЫЛКИ */}
			<LinkInsert
				text={props.text || ''}
				onTextUpdate={newText =>
					setProp((p: { text: string }) => {
						p.text = newText
					})
				}
			/>

			{/* Шрифт */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='mb-1 text-gray-500'>
					Шрифт
				</CUIText>
				<div className='w-full py-2 pl-3'>
					<Select
						items={fontOptions}
						value={fontOptions.find(f => f.value === props.fontFamily)}
						onChange={value =>
							setProp((props: { fontFamily: string | undefined }) => {
								props.fontFamily = value?.value
							})
						}
						getItemKey={item => item.value}
						getItemLabel={item => item.label}
						size='s'
						className='w-full'
					/>
				</div>
			</div>
			{/* Размер шрифта */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='mb-1 text-gray-500'>
					Размер шрифта
				</CUIText>
				<StepperField
					label=''
					value={props.fontSize === 'auto' ? '' : String(props.fontSize).replace(/px$/, '')}
					onChange={n =>
						setProp((props: { fontSize: string }) => {
							props.fontSize = n ? `${n}px` : 'auto'
						})
					}
					placeholder='auto'
				/>
			</div>
			{/* Начертание */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='mb-1 text-gray-500'>
					Начертание
				</CUIText>
				<div className='flex gap-3.5'>
					{textStyleOptions.map(option => (
						<Button
							key={option.key}
							view={option.isActive(props) ? 'primary' : 'ghost'}
							size='s'
							className='!p-0'
							style={{ width: '32px', height: '32px' }}
							onClick={() => setProp(option.toggle)}
							label={option.label}
						/>
					))}
				</div>
			</div>
			{/* Выравнивание */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='mb-1 text-gray-500'>
					Выравнивание
				</CUIText>
				<div className='flex w-fit gap-3.5'>
					{alignOptions.map(align => (
						<Button
							key={align.value}
							view={props.textAlign === align.value ? 'primary' : 'ghost'}
							size='s'
							className='!p-0'
							style={{ width: '32px', height: '32px' }}
							onClick={() =>
								setProp((props: { textAlign: string }) => {
									props.textAlign = align.value
								})
							}
							iconLeft={align.icon}
							label=''
							title={align.title}
						/>
					))}
				</div>
			</div>

			{/* Интервал */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='mb-1 text-gray-500'>
					Интервал
				</CUIText>
				<StepperField
					label=''
					value={props.lineHeight === 'auto' ? '' : String(props.lineHeight).replace(/px$/, '')}
					onChange={n =>
						setProp((props: { lineHeight: string }) => {
							props.lineHeight = n ? `${n}px` : 'auto'
						})
					}
					placeholder='auto'
				/>
			</div>

			{/* Цвет текста */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='mb-1 text-gray-500'>
					Цвет текста
				</CUIText>
				<div className='flex items-center gap-2 rounded-lg bg-[#F3F5F7] px-3 py-2'>
					<input
						type='color'
						value={props.color || '#ffffff'}
						onChange={e =>
							setProp((p: { color: string }) => {
								p.color = e.target.value
							})
						}
						className='h-6 w-6 rounded border-none bg-transparent p-0'
					/>
					<input
						type='text'
						readOnly
						value={props.color || '#ffffff'}
						className='w-17.5 border-none bg-transparent text-sm font-light text-[#23272F] focus:outline-none'
					/>
				</div>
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
					setProp(
						(p: {
							paddingTop: string
							paddingRight: string
							paddingBottom: string
							paddingLeft: string
						}) => {
							p.paddingTop = paddings.paddingTop
							p.paddingRight = paddings.paddingRight
							p.paddingBottom = paddings.paddingBottom
							p.paddingLeft = paddings.paddingLeft
						}
					)
				}}
			/>
		</div>
	)
}
