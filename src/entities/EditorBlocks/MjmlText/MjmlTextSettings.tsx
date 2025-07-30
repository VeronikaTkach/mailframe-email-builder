import { Button } from '@consta/uikit/Button'
import { Select } from '@consta/uikit/Select'
import { Text as CUIText } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useNode } from '@craftjs/core'
import React from 'react'

import type { MjmlTextProps } from './MjmlText.types'
import { insertMarkdownTemplate, markdownTemplates } from './utils'

const insertTypes = [
	{
		icon: () => (
			<svg width='18' height='18' viewBox='0 0 24 24'>
				<rect width='24' height='24' fill='#d4d4d4' />
				<rect x='4' y='4' width='16' height='16' fill='#fff' stroke='#aaa' strokeWidth='1' />
				<rect x='7' y='7' width='4' height='4' fill='#eee' stroke='#aaa' strokeWidth='0.5' />
				<rect x='13' y='7' width='4' height='4' fill='#eee' stroke='#aaa' strokeWidth='0.5' />
				<rect x='7' y='13' width='4' height='4' fill='#eee' stroke='#aaa' strokeWidth='0.5' />
				<rect x='13' y='13' width='4' height='4' fill='#eee' stroke='#aaa' strokeWidth='0.5' />
			</svg>
		),
		value: 'table',
		label: 'Таблица'
	},
	{
		icon: () => (
			<svg width='18' height='18' viewBox='0 0 24 24'>
				<circle cx='7' cy='7' r='2' fill='#aaa' />
				<rect x='11' y='6' width='8' height='2' fill='#eee' />
				<circle cx='7' cy='17' r='2' fill='#aaa' />
				<rect x='11' y='16' width='8' height='2' fill='#eee' />
			</svg>
		),
		value: 'ul',
		label: 'Список'
	},
	{
		icon: () => (
			<svg width='18' height='18' viewBox='0 0 24 24'>
				<text x='5' y='9' fontSize='6' fill='#aaa'>
					1.
				</text>
				<rect x='11' y='6' width='8' height='2' fill='#eee' />
				<text x='5' y='19' fontSize='6' fill='#aaa'>
					2.
				</text>
				<rect x='11' y='16' width='8' height='2' fill='#eee' />
			</svg>
		),
		value: 'ol',
		label: 'Нумерованный'
	}
]

type SetPropType = (callback: (props: MjmlTextProps) => void) => void

export const MjmlTextSettings: React.FC = () => {
	const {
		actions: { setProp },
		props
	} = useNode(node => ({
		props: node.data.props as MjmlTextProps
	}))

	const typedSetProp = setProp as SetPropType

	const fontOptions = [
		{ label: 'Inter', value: 'Inter' },
		{ label: 'Arial', value: 'Arial' },
		{ label: 'Verdana', value: 'Verdana' }
	]

	const alignOptions = [
		{ label: '⬅', value: 'left' },
		{ label: '↔', value: 'center' },
		{ label: '➡', value: 'right' },
		{ label: '⬌', value: 'justify' }
	]

	const lineHeights = [
		{ label: '1', value: '1' },
		{ label: '1.15', value: '1.15' },
		{ label: '1.5', value: '1.5' },
		{ label: '2', value: '2' }
	]

	// Обработчик вставки Markdown шаблонов
	const handleInsertMarkdown = (type: 'table' | 'ul' | 'ol') => {
		const template = markdownTemplates[type]
		const currentText = props.text || ''

		// Вставляем шаблон в конец текста
		const newText = insertMarkdownTemplate(
			currentText,
			template,
			currentText.length,
			currentText.length
		)

		typedSetProp(props => {
			props.text = newText
		})
	}

	return (
		<div className='space-y-6'>
			{/* Стиль текста */}
			<div>
				<CUIText size='s' weight='medium' className='mb-3 block'>
					Стиль текста
				</CUIText>
				<div className='flex gap-2'>
					{[
						{ tag: 'h1', label: 'H1' },
						{ tag: 'h2', label: 'H2' },
						{ tag: 'h3', label: 'H3' },
						{ tag: 'h4', label: 'H4' },
						{ tag: 'p', label: 'Aa' }
					].map(({ tag, label }) => (
						<Button
							key={tag}
							view={props.tag === tag ? 'primary' : 'secondary'}
							size='xs'
							onClick={() =>
								typedSetProp(props => {
									props.tag = tag as 'h1' | 'h2' | 'h3' | 'h4' | 'p'
								})
							}
							label={label}
						/>
					))}
				</div>
			</div>
			{/* Шрифт */}
			<div>
				<CUIText size='s' weight='medium' className='mb-3 block'>
					Шрифт
				</CUIText>
				<Select
					items={fontOptions}
					value={fontOptions.find(f => f.value === props.fontFamily)}
					onChange={value =>
						typedSetProp(props => {
							if (value?.value) {
								props.fontFamily = value.value
							}
						})
					}
					getItemKey={item => item.value}
					getItemLabel={item => item.label}
					size='s'
					className='w-full'
				/>
			</div>
			{/* Начертание */}
			<div>
				<CUIText size='s' weight='medium' className='mb-3 block'>
					Начертание
				</CUIText>
				<div className='flex gap-2'>
					<Button
						view={props.fontWeight === 'bold' ? 'primary' : 'secondary'}
						size='xs'
						onClick={() =>
							typedSetProp(props => {
								props.fontWeight = props.fontWeight === 'bold' ? 'normal' : 'bold'
							})
						}
						label='B'
					/>
					<Button
						view={props.fontStyle === 'italic' ? 'primary' : 'secondary'}
						size='xs'
						onClick={() =>
							typedSetProp(props => {
								props.fontStyle = props.fontStyle === 'italic' ? 'normal' : 'italic'
							})
						}
						label='I'
					/>
					<Button
						view={props.textDecoration === 'underline' ? 'primary' : 'secondary'}
						size='xs'
						onClick={() =>
							typedSetProp(props => {
								props.textDecoration = props.textDecoration === 'underline' ? 'none' : 'underline'
							})
						}
						label='U'
					/>
					<Button
						view={props.textDecoration === 'line-through' ? 'primary' : 'secondary'}
						size='xs'
						onClick={() =>
							typedSetProp(props => {
								props.textDecoration =
									props.textDecoration === 'line-through' ? 'none' : 'line-through'
							})
						}
						label='S'
					/>
					<Button
						view={props.textTransform === 'uppercase' ? 'primary' : 'secondary'}
						size='xs'
						onClick={() =>
							typedSetProp(props => {
								props.textTransform = props.textTransform === 'uppercase' ? 'none' : 'uppercase'
							})
						}
						label='T'
					/>
				</div>
			</div>
			{/* Размер шрифта */}
			<div>
				<CUIText size='s' weight='medium' className='mb-3 block'>
					Размер шрифта
				</CUIText>
				<div className='flex items-center gap-2'>
					<TextField
						type='number'
						value={String(parseInt(props.fontSize) || 14)}
						onChange={value =>
							typedSetProp(props => {
								if (value !== null) {
									props.fontSize = `${value}px`
								}
							})
						}
						size='s'
						className='w-20'
					/>
					<Button
						view='secondary'
						size='xs'
						onClick={() =>
							typedSetProp(props => {
								props.fontSize = `${(parseInt(props.fontSize) || 14) - 1}px`
							})
						}
						label='-'
					/>
					<Button
						view='secondary'
						size='xs'
						onClick={() =>
							typedSetProp(props => {
								props.fontSize = `${(parseInt(props.fontSize) || 14) + 1}px`
							})
						}
						label='+'
					/>
				</div>
			</div>
			{/* Выравнивание */}
			<div>
				<CUIText size='s' weight='medium' className='mb-3 block'>
					Выравнивание
				</CUIText>
				<div className='flex gap-2'>
					{alignOptions.map(align => (
						<Button
							key={align.value}
							view={props.textAlign === align.value ? 'primary' : 'secondary'}
							size='xs'
							onClick={() =>
								typedSetProp(props => {
									props.textAlign = align.value as 'left' | 'center' | 'right' | 'justify'
								})
							}
							label={align.label}
							title={align.value}
						/>
					))}
				</div>
			</div>
			{/* Интервал */}
			<div>
				<CUIText size='s' weight='medium' className='mb-3 block'>
					Интервал
				</CUIText>
				<Select
					items={lineHeights}
					value={lineHeights.find(f => f.value === props.lineHeight)}
					onChange={value =>
						typedSetProp(props => {
							if (value?.value) {
								props.lineHeight = value.value
							}
						})
					}
					getItemKey={item => item.value}
					getItemLabel={item => item.label}
					size='s'
					className='w-full'
				/>
			</div>
			{/* Вставка */}
			<div>
				<CUIText size='s' weight='medium' className='mb-3 block'>
					Вставка
				</CUIText>
				<div className='flex gap-2'>
					{insertTypes.map(item => (
						<Button
							key={item.value}
							view={props.insertType === item.value ? 'primary' : 'secondary'}
							size='xs'
							iconLeft={item.icon}
							onClick={() => handleInsertMarkdown(item.value as 'table' | 'ul' | 'ol')}
							aria-label={item.label}
							title={item.label}
						/>
					))}
				</div>
			</div>
			{/* Цвет текста */}
			<div>
				<CUIText size='s' weight='medium' className='mb-3 block'>
					Цвет текста
				</CUIText>
				<TextField
					type='color'
					value={props.color || '#33363C'}
					onChange={value =>
						typedSetProp(props => {
							if (value !== null) {
								props.color = value
							}
						})
					}
					size='s'
					className='w-full'
				/>
			</div>
			{/* Внешние отступы */}
			<div>
				<CUIText size='s' weight='medium' className='mb-3 block'>
					Внешние отступы
				</CUIText>
				<div className='grid grid-cols-2 gap-x-2 gap-y-1 text-xs'>
					{(
						[
							{ side: 'marginTop', label: 'Верх' },
							{ side: 'marginRight', label: 'Правая' },
							{ side: 'marginBottom', label: 'Низ' },
							{ side: 'marginLeft', label: 'Левая' }
						] as const
					).map(({ side, label }) => (
						<div className='flex items-center space-x-1' key={side}>
							<span className='w-10'>{label}</span>
							<Button
								size='xs'
								view='secondary'
								onClick={() =>
									typedSetProp(props => {
										props[side] = (parseInt(props[side]) || 0) - 1 + 'px'
									})
								}
								label='-'
							/>
							<TextField
								type='number'
								value={String(parseInt(props[side]) || 0)}
								onChange={value =>
									typedSetProp(props => {
										if (value !== null) {
											props[side] = value + 'px'
										}
									})
								}
								size='xs'
								className='w-12'
							/>
							<Button
								size='xs'
								view='secondary'
								onClick={() =>
									typedSetProp(props => {
										props[side] = (parseInt(props[side]) || 0) + 1 + 'px'
									})
								}
								label='+'
							/>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
