import { useNode } from '@craftjs/core'
import type React from 'react'

import type { MjmlBlockProps } from './MjmlBlock.types'
import { MjmlBlockSettings } from './MjmlBlockSettings'

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

export const MjmlBlock = ({
	children,
	style = {},
	background,
	widthPercent,
	height,
	align = 'left',
	paddingTop,
	paddingRight,
	paddingBottom,
	paddingLeft,
	...rest
}: MjmlBlockProps) => {
	const {
		connectors: { connect, drag }
	} = useNode()

	const widthPct = clamp(widthPercent ?? 100, 0, 100)

	const alignMargins: Pick<React.CSSProperties, 'marginLeft' | 'marginRight'> = (() => {
		switch (align) {
			case 'center':
				return { marginLeft: 'auto', marginRight: 'auto' }
			case 'right':
				return { marginLeft: 'auto', marginRight: '0px' }
			case 'left':
			default:
				return { marginLeft: '0px', marginRight: 'auto' }
		}
	})()

	const resolvedStyle: React.CSSProperties = {
		...style,

		background: background ?? (style.background as string) ?? 'rgba(99, 102, 241, 0.05)',
		width: `${widthPct}%`,
		height: height ?? (style.height as string),
		...alignMargins,
		paddingTop: paddingTop ?? (style.paddingTop as string) ?? '0px',
		paddingRight: paddingRight ?? (style.paddingRight as string) ?? '0px',
		paddingBottom: paddingBottom ?? (style.paddingBottom as string) ?? '0px',
		paddingLeft: paddingLeft ?? (style.paddingLeft as string) ?? '0px',
		minHeight: (style.minHeight as string) ?? '40px',
		boxSizing: 'border-box'
	}

	return (
		<div
			{...rest}
			ref={(ref: HTMLDivElement | null) => {
				if (ref) connect(drag(ref))
			}}
			style={resolvedStyle}
		>
			{children}
		</div>
	)
}

MjmlBlock.craft = {
	props: {
		background: 'rgba(99, 102, 241, 0.05)',
		widthPercent: 100,
		height: 'auto',
		align: 'left',
		paddingTop: '0px',
		paddingRight: '0px',
		paddingBottom: '0px',
		paddingLeft: '0px',
		style: {
			// flex: 1
		}
	},
	name: 'Блок',
	related: {
		settings: MjmlBlockSettings
	},
	rules: {
		canMoveIn: () => true
	}
}
