import { useNode } from '@craftjs/core'

import type { MjmlButtonProps } from './MjmlButton.types'
import { MjmlButtonSettings } from './MjmlButtonSettings'

export const MjmlButton = ({
	text,
	url,
	color,
	backgroundColor,
	borderRadius,
	width,
	height,
	align,
	paddingTop,
	paddingRight,
	paddingBottom,
	paddingLeft,
	...props
}: MjmlButtonProps) => {
	const {
		connectors: { connect, drag }
	} = useNode()

	return (
		<div
			ref={ref => {
				if (ref) connect(drag(ref))
			}}
			style={{
				textAlign: align,
				paddingTop,
				paddingRight,
				paddingBottom,
				paddingLeft
			}}
		>
			<a href={url || undefined} target='_blank' rel='noopener noreferrer'>
				<button
					{...props}
					style={{
						color,
						backgroundColor,
						padding: '10px 15px',
						borderRadius,
						border: 'none',
						width,
						height,
						cursor: url ? 'pointer' : 'default'
					}}
				>
					{text}
				</button>
			</a>
		</div>
	)
}

MjmlButton.craft = {
	props: {
		text: 'Click me',
		url: '',
		backgroundColor: '#007bff',
		color: '#ffffff',
		borderRadius: '3px',
		width: 'auto',
		height: 'auto',
		align: 'center',
		paddingTop: '0px',
		paddingRight: '0px',
		paddingBottom: '0px',
		paddingLeft: '0px'
	},
	name: 'Кнопка',
	related: {
		settings: MjmlButtonSettings
	}
}
