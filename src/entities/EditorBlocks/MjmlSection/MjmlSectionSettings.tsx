import { IconAdd } from '@consta/icons/IconAdd'
import { IconTrash } from '@consta/icons/IconTrash'
import { Button } from '@consta/uikit/Button'
import { Switch } from '@consta/uikit/Switch'
import { Text } from '@consta/uikit/Text'
import { Element, type Node, useEditor, useNode } from '@craftjs/core'
import React from 'react'

import { PaddingsControl, StepperField } from '@/shared/ui'

import { MjmlBlock } from '../MjmlBlock'

import type { MjmlSectionProps } from './MjmlSection.types'

// Пропсы дочернего блока
interface MjmlBlockProps {
	widthPercent?: number
}

interface ContainerNodeProps {
	emailWidth?: number
}

/** Ширина письма из корневого Container */
function useEmailWidth(): number {
	const { rootNode } = useEditor(state => {
		const entry = Object.entries(state.nodes).find(([, node]) => {
			const n = node as Node
			return n.data?.name === 'Container' && !n.data?.parent
		})
		return { rootNode: entry ? (entry[1] as Node) : undefined }
	})
	const containerProps = (rootNode?.data?.props as Partial<ContainerNodeProps>) ?? {}
	return containerProps.emailWidth ?? 600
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

	/** Текущая ширина колонки в px */
	const getChildWidthPx = (childId: string): number => {
		const n = query.node(childId).get() as Node
		const { widthPercent } = (n.data.props as Partial<MjmlBlockProps>) ?? {}
		const pct =
			typeof widthPercent === 'number' && isFinite(widthPercent)
				? widthPercent
				: 100 / Math.max(1, childNodes.length)
		return Math.round((pct / 100) * emailWidth)
	}

	/** Установить ширину колонки в px (пересчёт в %) */
	const setChildWidthPx = (childId: string, px: number) => {
		const pct = Math.max(0, Math.min(100, (px / emailWidth) * 100))
		actions.setProp(childId, (p: unknown) => {
			const props = p as MjmlBlockProps
			props.widthPercent = Math.round(pct)
		})
	}

	/** Равномерно распределить ширины */
	const redistributeEven = (ids: string[]) => {
		const each = Math.floor(100 / Math.max(1, ids.length))
		const lastRemainder = 100 - each * (ids.length - 1)
		ids.forEach((cid, i) =>
			actions.setProp(cid, (p: unknown) => {
				const props = p as MjmlBlockProps
				props.widthPercent = i === ids.length - 1 ? lastRemainder : each
			})
		)
	}

	/** Добавить колонку */
	const handleAddColumn = () => {
		if (!canAdd) return
		const newNode = query.createNode(<Element is={MjmlBlock} canvas />)
		actions.add(newNode, id)
		const afterIds = [...childNodes.map(String), newNode.id as string]
		redistributeEven(afterIds)
	}

	/** Удалить колонку */
	const handleRemoveColumn = (cid: string) => {
		if (!canRemove) return
		actions.delete(cid)
		const afterIds = childNodes.filter(id0 => id0 !== cid).map(String)
		if (afterIds.length) redistributeEven(afterIds)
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
			{/* Заголовок и счётчик колонок */}
			<div className='flex items-center justify-between gap-4'>
				{[...Array(childNodes.length)].map((_, i) => (
					<div
						key={i}
						className='text-m w-full rounded-md bg-gray-100 py-1 text-center text-gray-600'
					>
						{i + 1}
					</div>
				))}
				<Button
					size='s'
					view='ghost'
					iconLeft={IconAdd}
					onClick={handleAddColumn}
					disabled={!canAdd}
					title='Добавить контейнер'
				/>
			</div>

			{/* Список контейнеров */}
			<div className='space-y-3'>
				{childNodes.map((cid, idx) => (
					<div key={cid} className='flex items-center justify-between gap-3'>
						<div className='flex items-center gap-3'>
							<span className='text-gray-400'>⋮⋮</span>
							<Text size='s'>Контейнер {idx + 1}</Text>
							<Button
								view='ghost'
								size='xs'
								iconLeft={IconTrash}
								onClick={() => handleRemoveColumn(String(cid))}
								disabled={!canRemove}
								title='Удалить контейнер'
							/>
						</div>
						<div className='flex items-center gap-2'>
							<StepperField
								value={String(getChildWidthPx(String(cid)))}
								min={0}
								max={emailWidth}
								step={10}
								onChange={(n: number) => setChildWidthPx(String(cid), n)}
							/>
						</div>
					</div>
				))}
			</div>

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
					/>
				</div>
			</div>

			{/* Цвет фона СЕКЦИИ */}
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
								p.containersBackground = e.target.value // только секция
							})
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

			{/* Фоновое изображение*/}
			<div className='flex items-center justify-between'>
				<Text size='s' className='text-gray-700'>
					Фоновое изображение
				</Text>
				<Switch
					checked={hasBgImage}
					onChange={e =>
						actions.setProp(id, (p: MjmlSectionProps) => {
							p.hasBgImage = e.target.checked
							if (!e.target.checked) p.bgImageUrl = null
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
					value={{ paddingTop, paddingRight, paddingBottom, paddingLeft }}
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
