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
	...props
}: MjmlSectionProps) => {
	const {
		connectors: { connect }
	} = useNode()

	return (
		<div
			{...props}
			ref={ref => {
				if (ref) connect(ref)
			}}
			style={{
				margin: '10px 0',
				background: 'rgba(0,0,0,0.03)',
				display: 'flex',
				gap: `${gap}px`,
				minHeight: '100px',
				paddingTop,
				paddingRight,
				paddingBottom,
				paddingLeft,
				boxSizing: 'border-box'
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
		hasBgImage: false,
		containersBackground: '#FFFFFF'
	},
	name: 'Section',
	related: {
		settings: MjmlSectionSettings
	},
	rules: {
		canMoveIn: (nodes: Node[]) => nodes.every(node => node.data.type === MjmlBlock)
	}
}
