import { type Node, useNode } from '@craftjs/core'

import { MjmlBlock } from '../MjmlBlock'

import type { MjmlSectionProps } from './MjmlSection.types'
import { MjmlSectionSettings } from './MjmlSectionSettings'

export const MjmlSection = ({
	children,
	gap = 20,
	paddingTop = '20px',
	paddingRight = '20px',
	paddingBottom = '20px',
	paddingLeft = '20px',
	containersBackground = 'transparent',
	borderRadius = '0px',
	hasBgImage = false,
	bgImageUrl = null,
	bgSize = 'cover',
	bgRepeat = 'no-repeat',
	bgPosition = 'center'
}: MjmlSectionProps) => {
	const {
		connectors: { connect }
	} = useNode()

	return (
		<div
			ref={ref => {
				if (ref) connect(ref)
			}}
			style={{
				margin: '10px 0',
				display: 'flex',
				alignItems: 'flex-start',
				gap: `${gap}px`,
				minHeight: 0,
				paddingTop,
				paddingRight,
				paddingBottom,
				paddingLeft,
				boxSizing: 'border-box',
				borderRadius,
				background: containersBackground,
				backgroundImage: hasBgImage && bgImageUrl ? `url(${bgImageUrl})` : undefined,
				backgroundSize: bgSize,
				backgroundRepeat: bgRepeat,
				backgroundPosition: bgPosition
			}}
		>
			{children}
		</div>
	)
}

MjmlSection.craft = {
	props: {
		gap: 20,
		paddingTop: '20px',
		paddingRight: '20px',
		paddingBottom: '20px',
		paddingLeft: '20px',
		containersBackground: 'transparent',
		borderRadius: '0px',
		hasBgImage: false,
		bgImageUrl: null,
		bgSize: 'cover',
		bgRepeat: 'no-repeat',
		bgPosition: 'center'
	},
	name: 'Сетки',
	related: {
		settings: MjmlSectionSettings
	},
	rules: {
		canMoveIn: (nodes: Node[]) => nodes.every(node => node.data.type === MjmlBlock)
	}
}
