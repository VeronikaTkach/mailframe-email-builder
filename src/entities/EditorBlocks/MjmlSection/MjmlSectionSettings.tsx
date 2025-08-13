import { Button } from '@consta/uikit/Button'
import { Switch } from '@consta/uikit/Switch'
import { Text } from '@consta/uikit/Text'
import { Element, useEditor, useNode } from '@craftjs/core'
import React from 'react'

import { PaddingsControl, StepperField } from '@/shared/ui'

import { MjmlBlock } from '../MjmlBlock'

import type { MjmlSectionProps } from './MjmlSection.types'

/** Поиск корневого Container, чтобы знать ширину письма (emailWidth) */
function useEmailWidth() {
	const { rootNode } = useEditor(state => {
		const entry = Object.entries(state.nodes).find(
			([, node]) => (node as any).data?.name === 'Container' && !(node as any).data?.parent
		)
		return { rootNode: entry ? (entry[1] as any) : undefined }
	})
	const emailWidth: number = rootNode?.data?.props?.emailWidth || 600
	return emailWidth
}

export const MjmlSectionSettings: React.FC = () => {
	const emailWidth = useEmailWidth()

	const { id, childNodes, props } = useNode(node => ({
		id: node.id,
		childNodes: node.data.nodes || [],
		props: node.data.props as MjmlSectionProps
	}))
	const { actions, query } = useEditor()

	const maxCols = 4
	const minCols = 1
	const canAdd = childNodes.length < maxCols
	const canRemove = childNodes.length > minCols

	/** Берём widthPercent каждого MjmlBlock и конвертируем в px для UI */
	const getChildWidthPx = (childId: string): number => {
		const n = query.node(childId).get()
		const wp = (n.data.props as any)?.widthPercent
		const pct = typeof wp === 'number' && isFinite(wp) ? wp : 100 / Math.max(1, childNodes.length)
		return Math.round((pct / 100) * emailWidth)
	}

	/** Устанавливаем ширину блока в px -> пересчитываем в % от emailWidth */
	const setChildWidthPx = (childId: string, px: number) => {
		const pct = Math.max(0, Math.min(100, (px / emailWidth) * 100))
		actions.setProp(childId, (p: any) => {
			p.widthPercent = Math.round(pct)
		})
	}

	/** Равномерно распределить ширину между всеми колонками */
	const redistributeEven = (ids: string[]) => {
		const each = Math.floor(100 / Math.max(1, ids.length))
		const lastRemainder = 100 - each * (ids.length - 1)
		ids.forEach((cid, i) =>
			actions.setProp(cid, (p: any) => {
				p.widthPercent = i === ids.length - 1 ? lastRemainder : each
			})
		)
	}

	/** Добавить колонку */
	const handleAddColumn = () => {
		if (!canAdd) return
		const newNode = query.createNode(<Element is={MjmlBlock} canvas />)
		actions.add(newNode, id)
		const afterIds = [...childNodes.map(String), newNode.id as string]
		// равномерно распределяем
		redistributeEven(afterIds)
	}

	/** Удалить колонку */
	const handleRemoveColumn = (cid: string) => {
		if (!canRemove) return
		actions.delete(cid)
		const afterIds = childNodes.filter(id0 => id0 !== cid).map(String)
		if (afterIds.length) redistributeEven(afterIds)
	}

	/** Применить цвет фона ко всем контейнерам */
	const applyBackgroundToAll = (color: string) => {
		childNodes.forEach(cid => {
			actions.setProp(cid, (p: any) => {
				p.background = color
			})
		})
	}

	/** Рендер строки управления для одного контейнера */
	const renderRow = (cid: string, index: number) => {
		const widthPx = getChildWidthPx(cid)
		return (
			<div key={cid} className='flex items-center justify-between gap-3'>
				<div className='flex items-center gap-3'>
					{/* условная иконка «перетаскивания» для вида */}
					<span className='text-gray-400'>⋮⋮</span>
					<Text size='s'>Контейнер {index + 1}</Text>
					<Button
						view='ghost'
						size='xs'
						iconLeft={({ className }) => <span className={className}>🗑️</span>}
						disabled={!canRemove}
						onClick={() => handleRemoveColumn(cid)}
						title='Удалить контейнер'
					/>
				</div>

				<div className='flex items-center gap-2'>
					<StepperField
						value={String(widthPx)}
						min={0}
						max={emailWidth}
						step={10}
						onChange={(n: number) => setChildWidthPx(cid, n)}
						className='w-28'
					/>
					<span className='text-xs text-gray-500'>px</span>
				</div>
			</div>
		)
	}

	const gap = props.gap ?? 20
	const paddingTop = props.paddingTop ?? '20px'
	const paddingRight = props.paddingRight ?? '20px'
	const paddingBottom = props.paddingBottom ?? '20px'
	const paddingLeft = props.paddingLeft ?? '20px'
	const containersBackground = props.containersBackground ?? '#FFFFFF'
	const hasBgImage = !!props.hasBgImage

	return (
		<div className='space-y-5'>
			{/* Заголовок и счетчик колонок */}
			<div className='flex items-center justify-between'>
				<Text view='secondary' size='s'>
					Сетки
				</Text>
				<div className='flex items-center gap-2'>
					{[...Array(childNodes.length)].map((_, i) => (
						<div
							key={i}
							className='rounded-md border border-dashed px-3 py-1 text-sm text-gray-600'
						>
							{i + 1}
						</div>
					))}
					<Button
						size='xs'
						view='secondary'
						label='+'
						onClick={handleAddColumn}
						disabled={!canAdd}
						title='Добавить контейнер'
					/>
				</div>
			</div>

			{/* Список контейнеров */}
			<div className='space-y-3'>{childNodes.map((cid, idx) => renderRow(String(cid), idx))}</div>

			{/* Отступы между контейнерами */}
			<div className='flex items-center justify-between'>
				<Text size='s' className='text-gray-700'>
					Отступы между контейнерами
				</Text>
				<div className='flex items-center gap-2'>
					<StepperField
						value={String(gap)}
						min={0}
						max={200}
						step={1}
						onChange={(n: number) =>
							actions.setProp(id, (p: MjmlSectionProps) => {
								p.gap = n
							})
						}
						className='w-28'
					/>
					<span className='text-xs text-gray-500'>px</span>
				</div>
			</div>

			{/* Цвет фона контейнера (применяется ко всем) */}
			<div>
				<Text size='s' className='mb-1 text-gray-700'>
					Цвет фона контейнера
				</Text>
				<div className='flex items-center gap-2 rounded-lg bg-[#F3F5F7] px-3 py-2'>
					<input
						type='color'
						value={containersBackground || '#ffffff'}
						onChange={e => {
							actions.setProp(id, (p: MjmlSectionProps) => {
								p.containersBackground = e.target.value
							})
							applyBackgroundToAll(e.target.value)
						}}
						className='h-6 w-6 rounded border-none bg-transparent p-0'
					/>
					<input
						type='text'
						readOnly
						value={containersBackground}
						className='w-24 border-none bg-transparent text-sm font-medium text-[#23272F] focus:outline-none'
					/>
				</div>
			</div>

			{/* Фоновое изображение — переключатель (резерв, без аплоада по ТЗ скрина) */}
			<div className='flex items-center justify-between'>
				<Text size='s' className='text-gray-700'>
					Фоновое изображение
				</Text>
				<Switch
					checked={hasBgImage}
					onChange={e =>
						actions.setProp(id, (p: MjmlSectionProps) => {
							p.hasBgImage = e.target.checked
						})
					}
					size='m'
					view='primary'
				/>
			</div>

			{/* Внешние отступы */}
			<div>
				<Text size='s' className='mb-1 text-gray-700'>
					Внешние отступы
				</Text>
				<PaddingsControl
					value={{
						paddingTop,
						paddingRight,
						paddingBottom,
						paddingLeft
					}}
					onChange={pad =>
						actions.setProp(id, (p: MjmlSectionProps) => {
							p.paddingTop = pad.paddingTop
							p.paddingRight = pad.paddingRight
							p.paddingBottom = pad.paddingBottom
							p.paddingLeft = pad.paddingLeft
						})
					}
				/>
			</div>
		</div>
	)
}
