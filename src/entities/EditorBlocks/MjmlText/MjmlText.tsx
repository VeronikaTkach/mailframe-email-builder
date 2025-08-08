import { useEditor, useNode } from '@craftjs/core'

import type { MjmlTextProps } from './MjmlText.types'
import { MjmlTextSettings } from './MjmlTextSettings'
import { markdownToHtml } from './utils'

export const MjmlText = ({
	text,
	fontSize,
	fontFamily,
	fontWeight,
	fontStyle,
	textDecoration,
	textTransform,
	textAlign,
	lineHeight,
	color,
	paddingTop,
	paddingRight,
	paddingBottom,
	paddingLeft
}: MjmlTextProps) => {
	const {
		connectors: { connect, drag },
		setProp,
		id
	} = useNode()

	const { active } = useEditor(state => ({
		active: state.nodes[id]?.events.selected
	}))

	const sharedStyles: React.CSSProperties = {
		fontSize,
		fontFamily,
		fontWeight,
		fontStyle,
		textDecoration,
		textTransform,
		textAlign,
		lineHeight,
		color,
		paddingTop,
		paddingRight,
		paddingBottom,
		paddingLeft
	}

	if (active) {
		return (
			<div
				ref={node => {
					if (node) connect(drag(node))
				}}
				style={sharedStyles}
				contentEditable
				suppressContentEditableWarning
				onBlur={e => {
					const newText = e.currentTarget.innerText
					setProp(props => {
						props.text = newText
					})
				}}
			>
				{text || 'Новый текст'}
			</div>
		)
	}

	return (
		<div
			ref={node => {
				if (node) connect(drag(node))
			}}
			style={sharedStyles}
			dangerouslySetInnerHTML={{ __html: markdownToHtml(text || '') }}
		/>
	)
}

MjmlText.craft = {
	props: {
		text: 'Введите текст...',
		tag: 'p',
		fontSize: '14px',
		fontFamily: 'Arial',
		fontWeight: 'normal',
		fontStyle: 'normal',
		textDecoration: 'none',
		textTransform: 'none',
		textAlign: 'left',
		lineHeight: '1.5',
		color: '#33363C',
		marginTop: '0px',
		marginRight: '0px',
		marginBottom: '0px',
		marginLeft: '0px'
	},
	name: 'Текст',
	related: {
		settings: MjmlTextSettings
	}
}
