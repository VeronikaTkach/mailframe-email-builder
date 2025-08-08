import type { IconComponent } from '@consta/icons/Icon'
import { IconAdd } from '@consta/icons/IconAdd'
import { IconAlignBlocksLeft } from '@consta/icons/IconAlignBlocksLeft'
import { IconAlignBlocksRight } from '@consta/icons/IconAlignBlocksRight'
import { Button } from '@consta/uikit/Button'
import { Text as CUIText } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useNode } from '@craftjs/core'
import {
	DndContext,
	type DragEndEvent,
	PointerSensor,
	closestCenter,
	useSensor,
	useSensors
} from '@dnd-kit/core'
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable'
import * as React from 'react'

import { IconAlignBlocksMid } from '@/shared/icons'
import { AlignButtons, type AlignOption, PaddingsControl, StepperField } from '@/shared/ui'

import type { MjmlSocialBlockProps, SocialItem } from './MjmlSocialBlock.types'
import { SortableSocialItem } from './SortableSocialItem'

const makeItem = (): SocialItem => ({
	id: Math.random().toString(36).slice(2),
	name: 'Social',
	href: '',
	src: 'https://cdn-icons-png.flaticon.com/512/174/174848.png'
})

const alignOptions: AlignOption[] = [
	{ Icon: IconAlignBlocksLeft as IconComponent, value: 'left' },
	{ Icon: IconAlignBlocksMid as IconComponent, value: 'center' },
	{ Icon: IconAlignBlocksRight as IconComponent, value: 'right' }
]

export const MjmlSocialBlockSettings: React.FC = () => {
	const {
		actions: { setProp },
		items,
		selectedIndex = 0,
		size = 32,
		gap = 10,
		align = 'left',
		paddingTop = '0px',
		paddingRight = '0px',
		paddingBottom = '0px',
		paddingLeft = '0px'
	} = useNode<MjmlSocialBlockProps>(node => ({
		items: node.data.props.items,
		selectedIndex: node.data.props.selectedIndex,
		size: node.data.props.size,
		gap: node.data.props.gap,
		align: node.data.props.align,
		background: node.data.props.background,
		paddingTop: node.data.props.paddingTop,
		paddingRight: node.data.props.paddingRight,
		paddingBottom: node.data.props.paddingBottom,
		paddingLeft: node.data.props.paddingLeft
	}))

	const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

	const safeIndex = Math.min(Math.max(selectedIndex ?? 0, 0), Math.max(items.length - 1, 0))
	const selected = items[safeIndex]

	const handleAdd = () => {
		setProp((p: MjmlSocialBlockProps) => {
			p.items = [...(p.items || []), makeItem()]
			p.selectedIndex = p.items?.length || 0
		})
	}

	const handleRemoveAt = (idx: number) => {
		setProp((p: MjmlSocialBlockProps) => {
			const list = [...(p.items || [])]
			list.splice(idx, 1)
			p.items = list
			p.selectedIndex = Math.min(idx, Math.max(list.length - 1, 0))
		})
	}

	const handleSelectAt = (idx: number) => {
		setProp((p: MjmlSocialBlockProps) => {
			p.selectedIndex = idx
		})
	}

	const handleDragEnd = (event: DragEndEvent) => {
		const { active, over } = event
		if (!over || active.id === over.id) return

		const oldIndex = items.findIndex(i => i.id === active.id)
		const newIndex = items.findIndex(i => i.id === over.id)
		if (oldIndex === -1 || newIndex === -1) return

		setProp((p: MjmlSocialBlockProps) => {
			p.items = arrayMove(p.items || [], oldIndex, newIndex)

			if (p.selectedIndex === oldIndex) {
				p.selectedIndex = newIndex
			} else if (oldIndex < (p.selectedIndex ?? 0) && newIndex >= (p.selectedIndex ?? 0)) {
				p.selectedIndex = (p.selectedIndex ?? 0) - 1
			} else if (oldIndex > (p.selectedIndex ?? 0) && newIndex <= (p.selectedIndex ?? 0)) {
				p.selectedIndex = (p.selectedIndex ?? 0) + 1
			}
		})
	}

	return (
		<div className='space-y-4'>
			{/* Добавить соцсеть */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='text-gray-500'>
					Добавить соцсеть
				</CUIText>
				<Button view='ghost' size='s' iconLeft={IconAdd} onClick={handleAdd} />
			</div>

			{/* Сортируемый список */}
			<DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
				<SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
					<div className='space-y-2'>
						{items.map((it, idx) => (
							<SortableSocialItem
								key={it.id}
								item={it}
								active={idx === safeIndex}
								onSelect={() => handleSelectAt(idx)}
								onRemove={() => handleRemoveAt(idx)}
							/>
						))}
						{items.length === 0 && (
							<CUIText size='xs' view='secondary'>
								Нет элементов — добавьте первую соцсеть.
							</CUIText>
						)}
					</div>
				</SortableContext>
			</DndContext>

			{/* URL выбранной соцсети */}
			<div className='space-y-1'>
				<CUIText size='s' weight='light' className='text-gray-500'>
					URL
				</CUIText>
				<TextField
					value={selected?.href ?? ''}
					onChange={val =>
						setProp((p: MjmlSocialBlockProps) => {
							if (!p.items?.[safeIndex]) return
							p.items[safeIndex] = { ...p.items[safeIndex], href: val ?? '' }
						})
					}
					placeholder='https://example.com'
				/>
			</div>

			{/* Размер иконки */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='text-gray-500'>
					Размер иконки
				</CUIText>
				<StepperField
					label=''
					value={String(size)}
					onChange={n =>
						setProp((p: MjmlSocialBlockProps) => {
							p.size = Number(n || 0) || 0
						})
					}
					min={8}
					max={128}
					step={1}
				/>
			</div>

			{/* Отступы между иконками */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='text-gray-500'>
					Отступы между иконками
				</CUIText>
				<StepperField
					label=''
					value={String(gap)}
					onChange={n =>
						setProp((p: MjmlSocialBlockProps) => {
							p.gap = Number(n || 0) || 0
						})
					}
					min={0}
					max={64}
					step={1}
				/>
			</div>

			{/* Выравнивание */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='text-gray-500'>
					Выравнивание
				</CUIText>
				<AlignButtons
					options={alignOptions}
					value={align}
					onChange={newAlign =>
						setProp((p: MjmlSocialBlockProps) => {
							p.align = newAlign
						})
					}
				/>
			</div>

			{/* Padding */}
			<div>
				<PaddingsControl
					value={{ paddingTop, paddingRight, paddingBottom, paddingLeft }}
					onChange={pad =>
						setProp((p: MjmlSocialBlockProps) => {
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
