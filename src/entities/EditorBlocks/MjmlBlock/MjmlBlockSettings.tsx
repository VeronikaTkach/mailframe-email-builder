import type { IconComponent } from '@consta/icons/Icon'
import { IconAlignBlocksLeft } from '@consta/icons/IconAlignBlocksLeft'
import { IconAlignBlocksRight } from '@consta/icons/IconAlignBlocksRight'
import { Text } from '@consta/uikit/Text'
import { useNode } from '@craftjs/core'
import React from 'react'

import { AlignButtons, PaddingsControl, StepperField } from '@/shared/ui'
import { BackgroundControl } from '@/shared/ui/BackgroundControl'
import { RadiusField } from '@/shared/ui/RadiusField'

import type { MjmlBlockProps } from './MjmlBlock.types'
import { IconAlignBlocksMid } from '@/shared'

export const MjmlBlockSettings: React.FC = () => {
	const {
		actions: { setProp },
		background = 'transparent',
		widthPercent = 100,
		height = 'auto',
		align = 'left',
		paddingTop = '0px',
		paddingRight = '0px',
		paddingBottom = '0px',
		paddingLeft = '0px',
		borderRadius = '0px'
	} = useNode<MjmlBlockProps>(node => ({
		background: node.data.props.background,
		widthPercent: node.data.props.widthPercent,
		height: node.data.props.height,
		align: node.data.props.align,
		paddingTop: node.data.props.paddingTop,
		paddingRight: node.data.props.paddingRight,
		paddingBottom: node.data.props.paddingBottom,
		paddingLeft: node.data.props.paddingLeft,
		borderRadius: node.data.props.borderRadius
	}))

	const handleWidthPercentChange = (n: number) => {
		const clamped = Math.max(0, Math.min(100, Number.isFinite(n) ? n : 0))
		const rounded = Math.round(clamped)
		setProp((p: MjmlBlockProps) => {
			p.widthPercent = rounded
		})
	}

	// если извне пришёл дробный, показываем округлённый
	const displayWidth = Math.round(Number(widthPercent ?? 0))

	const [heightInput, setHeightInput] = React.useState(
		height === 'auto' ? '' : String(height).replace(/px$/, '')
	)
	React.useEffect(() => {
		setHeightInput(height === 'auto' ? '' : String(height).replace(/px$/, ''))
	}, [height])

	const handleHeightChange = (n: number) => {
		const v = Math.max(0, Math.min(2000, Number.isFinite(n) ? n : 0))
		setProp((p: MjmlBlockProps) => {
			p.height = `${v}px`
		})
	}
	const handleHeightChangeRaw = (v: string | number) => setHeightInput(String(v ?? ''))
	const handleHeightBlur = () => {
		if (heightInput.trim() === '') {
			setProp((p: MjmlBlockProps) => {
				p.height = 'auto'
			})
			return
		}
		const n = parseInt(heightInput, 10)
		if (!isNaN(n) && n >= 0 && n <= 2000) {
			setProp((p: MjmlBlockProps) => {
				p.height = `${n}px`
			})
		} else {
			setHeightInput(height === 'auto' ? '' : String(height).replace(/px$/, ''))
		}
	}
	const handleHeightKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') handleHeightBlur()
	}

	const alignOptions = [
		{ Icon: IconAlignBlocksLeft as IconComponent, value: 'left' as const },
		{ Icon: IconAlignBlocksMid as IconComponent, value: 'center' as const },
		{ Icon: IconAlignBlocksRight as IconComponent, value: 'right' as const }
	]

	return (
		<div className='flex flex-col gap-6'>
			{/* Фон блока */}
			<BackgroundControl
				value={background}
				onChange={v =>
					setProp((p: MjmlBlockProps) => {
						p.background = v
					})
				}
			/>
			{/* Ширина блока (в процентах) */}
			<div className='flex items-center justify-between'>
				<div>
					<Text size='s' weight='light' className='mb-1 text-gray-500'>
						Ширина блока, %
					</Text>
					<span className='text-xs text-gray-400'>0–100%</span>
				</div>

				<div className='flex items-center gap-2'>
					<StepperField
						value={String(displayWidth)}
						min={0}
						max={100}
						step={1}
						onChange={handleWidthPercentChange}
					/>
				</div>
			</div>

			{/* Высота блока */}
			<div className='flex items-center justify-between'>
				<div>
					<Text size='s' weight='light' className='mb-1 text-gray-500'>
						Высота блока
					</Text>
					<div className='mt-1 text-xs text-gray-500'>от 40px до 400px</div>
				</div>

				<StepperField
					value={heightInput}
					min={0}
					max={400}
					step={10}
					onChange={handleHeightChange}
					onChangeRaw={handleHeightChangeRaw}
					onBlur={handleHeightBlur}
					onKeyDown={handleHeightKeyDown}
					placeholder='auto'
				/>
			</div>
			{/* Скругление */}
			<RadiusField
				label='Скругление углов'
				value={borderRadius}
				allowAuto={false}
				onChange={next =>
					setProp((p: MjmlBlockProps) => {
						p.borderRadius = next
					})
				}
			/>
			{/* Выравнивание */}
			<div className='flex items-center justify-between'>
				<Text size='s' weight='light' className='mb-1 text-gray-500'>
					Выравнивание
				</Text>
				<AlignButtons
					options={alignOptions}
					value={align}
					onChange={val =>
						setProp((p: MjmlBlockProps) => {
							p.align = val
						})
					}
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
				onChange={p => {
					setProp((props: MjmlBlockProps) => {
						props.paddingTop = p.paddingTop
						props.paddingRight = p.paddingRight
						props.paddingBottom = p.paddingBottom
						props.paddingLeft = p.paddingLeft
					})
				}}
			/>
		</div>
	)
}
