import { useNode } from '@craftjs/core'

import type { MjmlSpacerProps } from './MjmlSpacer.types'
import { MjmlSpacerSettings } from './MjmlSpacerSettings'

export const MjmlSpacer = ({
	thickness,
	lineStyle,
	color,
	align = 'left',
	background = '#FFFFFF',
	paddingTop = '20px',
	paddingRight = '20px',
	paddingBottom = '20px',
	paddingLeft = '20px'
}: MjmlSpacerProps) => {
	const {
		connectors: { connect, drag }
	} = useNode()

	const justifyContent =
		align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start'

	return (
		<div
			ref={(ref: HTMLDivElement | null) => {
				if (ref) connect(drag(ref))
			}}
			style={{
				display: 'flex',
				justifyContent,
				background,
				paddingTop,
				paddingRight,
				paddingBottom,
				paddingLeft
			}}
		>
			<div
				style={{
					width: '100%',
					borderTop: `${thickness} ${lineStyle?.value || 'solid'} ${color}`
				}}
			/>
		</div>
	)
}

MjmlSpacer.craft = {
	props: {
		thickness: '2px',
		lineStyle: { label: 'Сплошная', value: 'solid' },
		color: '#dddddd',
		align: 'left',
		background: '#FFFFFF',
		paddingTop: '20px',
		paddingRight: '20px',
		paddingBottom: '20px',
		paddingLeft: '20px'
	},
	related: {
		settings: MjmlSpacerSettings
	},
	name: 'Отступ'
}
