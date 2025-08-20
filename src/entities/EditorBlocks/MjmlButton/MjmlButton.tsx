import { useEditor, useNode } from '@craftjs/core'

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

	const { enabled } = useEditor(state => ({ enabled: state.options.enabled }))

	const buttonEl = (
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
				cursor: !enabled && url ? 'pointer' : 'default'
			}}
			onClick={
				enabled
					? e => {
							e.preventDefault()
							e.stopPropagation()
						}
					: undefined
			}
			onMouseDown={e => e.stopPropagation()}
		>
			{text}
		</button>
	)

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
			{!enabled && url ? (
				<a href={url} target='_blank' rel='noopener noreferrer'>
					{buttonEl}
				</a>
			) : (
				buttonEl
			)}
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
