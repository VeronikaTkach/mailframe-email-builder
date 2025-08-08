import { IconAlignCenter } from '@consta/icons/IconAlignCenter'
import { IconAlignLeft } from '@consta/icons/IconAlignLeft'
import { IconAlignRight } from '@consta/icons/IconAlignRight'
import { Button } from '@consta/uikit/Button'
import { Select } from '@consta/uikit/Select'
import { Text } from '@consta/uikit/Text'
import { useNode } from '@craftjs/core'
import React from 'react'

import { AlignButtons, PaddingsControl, StepperField } from '@/shared/ui'

import type { AlignOption, LineStyleOption, MjmlSpacerProps } from './MjmlSpacer.types'

const lineStyleOptions = [
	{ label: 'Сплошная', value: 'solid' as const },
	{ label: 'Пунктирная', value: 'dashed' as const },
	{ label: 'Точечная', value: 'dotted' as const }
]

const alignOptions: AlignOption[] = [
	{ Icon: IconAlignLeft, value: 'left', title: 'Влево' },
	{ Icon: IconAlignCenter, value: 'center', title: 'По центру' },
	{ Icon: IconAlignRight, value: 'right', title: 'Вправо' }
]

export const MjmlSpacerSettings: React.FC = () => {
	const {
		actions: { setProp },
		thickness,
		lineStyle,
		color,
		align = 'left',
		background = '#FFFFFF',
		paddingTop = '20px',
		paddingRight = '20px',
		paddingBottom = '20px',
		paddingLeft = '20px'
	} = useNode(node => ({
		thickness: node.data.props.thickness,
		lineStyle: node.data.props.lineStyle,
		color: node.data.props.color,
		align: node.data.props.align,
		background: node.data.props.background,
		paddingTop: node.data.props.paddingTop,
		paddingRight: node.data.props.paddingRight,
		paddingBottom: node.data.props.paddingBottom,
		paddingLeft: node.data.props.paddingLeft
	}))

	return (
		<div className='space-y-6 pb-6'>
			<div className='flex items-center justify-between'>
				<Text as='div' size='xl' weight='bold' className='!mb-0'>
					Отступ
				</Text>
				{/* крестик закрытия, если нужен */}
			</div>
			<hr className='my-2 border-t border-[#e5e7eb]' />
			{/* Фон блока */}
			<div className='flex items-center justify-between'>
				<Text size='s' className='font-medium'>
					Фон блока
				</Text>
				<div className='flex items-center gap-2 rounded bg-[#F3F5F7] px-3 py-2'>
					<input
						type='color'
						value={background}
						onChange={e =>
							setProp((p: MjmlSpacerProps) => {
								p.background = e.target.value
							})
						}
						className='h-6 w-6 rounded border-none bg-transparent p-0'
					/>
					<input
						type='text'
						value={background}
						readOnly
						className='w-20 border-none bg-transparent text-sm font-medium text-[#23272F] focus:outline-none'
						maxLength={7}
					/>
				</div>
			</div>

			{/* Режим разделения */}
			<div>
				<Text size='s' className='mb-1 font-medium'>
					Режим разделения: <span className='text-gray-500'>отступ</span>
				</Text>
				<div className='flex gap-2'>
					<Button view='ghost' size='s' iconLeft={align.icon} className='h-10 w-10 !p-0' />
					<Button view='primary' size='s' iconLeft={align.icon} className='h-10 w-10 !p-0' />
				</div>
			</div>

			{/* Высота */}
			<div>
				<Text size='s' className='mb-1 font-medium'>
					Высота
				</Text>
				<StepperField
					value={parseInt(thickness) || 100}
					min={0}
					max={999}
					step={1}
					onChange={n =>
						setProp((p: MjmlSpacerProps) => {
							p.thickness = `${n}px`
						})
					}
					className='w-full'
				/>
			</div>

			{/* Тип линии */}
			<div>
				<Text size='s' className='mb-1 font-medium'>
					Тип линии
				</Text>
				<Select
					items={lineStyleOptions}
					value={lineStyleOptions.find(o => o.value === lineStyle?.value || lineStyle)}
					onChange={(item: LineStyleOption | null) =>
						setProp((p: MjmlSpacerProps) => {
							p.lineStyle = item || lineStyleOptions[0]
						})
					}
					getItemKey={(item: LineStyleOption) => item.value}
					getItemLabel={item => item.label}
					className='w-full'
					size='s'
				/>
			</div>

			{/* Цвет линии */}
			<div>
				<Text size='s' className='mb-1 font-medium'>
					Цвет линии
				</Text>
				<div className='flex items-center gap-2 rounded bg-[#F3F5F7] px-3 py-2'>
					<input
						type='color'
						value={color}
						onChange={e =>
							setProp((p: MjmlSpacerProps) => {
								p.color = e.target.value
							})
						}
						className='h-6 w-6 rounded border-none bg-transparent p-0'
					/>
					<input
						type='text'
						value={color}
						readOnly
						className='w-20 border-none bg-transparent text-sm font-medium text-[#23272F] focus:outline-none'
						maxLength={7}
					/>
				</div>
			</div>

			{/* Выравнивание */}
			<div>
				<Text size='s' className='mb-1 font-medium'>
					Выравнивание
				</Text>
				<AlignButtons
					options={alignOptions}
					value={align}
					onChange={val =>
						setProp((p: MjmlSpacerProps) => {
							p.align = val
						})
					}
				/>
			</div>

			<hr className='my-2 border-t border-[#e5e7eb]' />
			{/* Внешние отступы */}
			<div>
				<Text size='s' className='mb-2 font-medium'>
					Внешние отступы
				</Text>
				<PaddingsControl
					value={{
						paddingTop: paddingTop ?? '20px',
						paddingRight: paddingRight ?? '20px',
						paddingBottom: paddingBottom ?? '20px',
						paddingLeft: paddingLeft ?? '20px'
					}}
					onChange={paddings =>
						setProp((p: MjmlSpacerProps) => {
							p.paddingTop = paddings.paddingTop
							p.paddingRight = paddings.paddingRight
							p.paddingBottom = paddings.paddingBottom
							p.paddingLeft = paddings.paddingLeft
						})
					}
				/>
			</div>
		</div>
	)
}
