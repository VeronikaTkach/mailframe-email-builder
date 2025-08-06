import { useNode } from '@craftjs/core'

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
		setProp
	} = useNode()

	return (
		<div
			ref={node => {
				if (node) connect(drag(node))
			}}
			style={{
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
			}}
			contentEditable
			suppressContentEditableWarning
			onInput={e => {
				setProp(props => {
					props.text = (e.target as HTMLElement).innerText
				})
			}}
			dangerouslySetInnerHTML={{ __html: markdownToHtml(text || 'Новый текст') }}
		/>
	)
}

MjmlText.craft = {
	props: {
		text: 'Введите текст...',
		tag: 'p',
		fontSize: '14px',
		fontFamily: 'Inter',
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
