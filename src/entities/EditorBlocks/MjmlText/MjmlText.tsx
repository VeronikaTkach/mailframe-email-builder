import { useEditor, useNode } from '@craftjs/core'

import type { MjmlTextProps } from './MjmlText.types'
import { MjmlTextSettings } from './MjmlTextSettings'
import { markdownToHtml } from './utils'

function parseMarkdownLink(md?: string) {
	if (!md) return null
	const match = md.match(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)(?:\{([^}]+)\})?/)
	if (!match) return null
	const text = match[1] || ''
	const url = match[2] || ''
	const attr = match[3] || ''
	const underline = /underline/.test(attr)
	return { text, url, underline }
}

function buildMarkdownLink({
	text,
	url,
	underline
}: {
	text: string
	url: string
	underline: boolean
}) {
	const attr: string[] = []
	if (underline) attr.push('underline')
	return attr.length ? `[${text}](${url}){${attr.join(' ')}}` : `[${text}](${url})`
}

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

	const parsed = parseMarkdownLink(text)
	const displayText = parsed?.text || text || 'Новый текст'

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
						if (parsed?.url) {
							props.text = buildMarkdownLink({
								text: newText,
								url: parsed.url,
								underline: parsed.underline
							})
						} else {
							props.text = newText
						}
					})
				}}
			>
				{displayText}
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
		paddingTop: '0px',
		paddingRight: '0px',
		paddingBottom: '0px',
		paddingLeft: '0px'
	},
	name: 'Текст',
	related: {
		settings: MjmlTextSettings
	}
}
