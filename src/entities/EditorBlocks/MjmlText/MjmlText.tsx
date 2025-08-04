import { useNode } from '@craftjs/core'
import React, { useEffect, useRef, useState } from 'react'

import type { MjmlTextProps } from './MjmlText.types'
import { MjmlTextSettings } from './MjmlTextSettings'
import { MarkdownRenderer, getTextFromElement } from './utils'

export const MjmlText = ({
	text,
	tag,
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
	paddingLeft,
	...props
}: MjmlTextProps) => {
	const {
		connectors: { connect, drag },
		setProp
	} = useNode()
	const ref = useRef<HTMLElement>(null)
	const [isEditing, setIsEditing] = useState(false)
	const [markdownText, setMarkdownText] = useState(text || 'Новый текст')

	// Обновляем локальное состояние при изменении props
	useEffect(() => {
		setMarkdownText(text || 'Новый текст')
	}, [text])

	const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
		setIsEditing(false)
		setProp((props: Record<string, unknown>) => {
			props.text = getTextFromElement(e.currentTarget)
		})
	}

	const handleFocus = () => {
		setIsEditing(true)
	}

	const Tag = tag || 'p'

	return (
		<div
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
		>
			{isEditing ? (
				<Tag
					{...props}
					ref={(node: HTMLElement | null) => {
						if (node) {
							connect(drag(node))
							ref.current = node
						}
					}}
					style={{
						padding: '5px 0',
						outline: 'none',
						cursor: 'text',
						whiteSpace: 'pre-wrap'
					}}
					contentEditable
					suppressContentEditableWarning
					onBlur={handleBlur}
					onFocus={handleFocus}
					spellCheck={false}
				>
					{markdownText}
				</Tag>
			) : (
				<div
					ref={(node: HTMLElement | null) => {
						if (node) {
							connect(drag(node))
						}
					}}
					onClick={() => setIsEditing(true)}
					style={{ cursor: 'text', padding: '5px 0' }}
				>
					<MarkdownRenderer text={markdownText} />
				</div>
			)}
		</div>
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
