import { useNode } from '@craftjs/core'
import { useRef } from 'react'

import type { MjmlHtmlProps } from './MjmlHtml.types'
import { MjmlHtmlSettings } from './MjmlHtmlSettings'
import './styles/display-styles.scss'

export const MjmlHtml = ({
	html,
	marginTop,
	marginRight,
	marginBottom,
	marginLeft,
	...props
}: MjmlHtmlProps) => {
	const {
		connectors: { connect, drag }
	} = useNode()
	const ref = useRef<HTMLDivElement>(null)

	return (
		<div
			style={{
				marginTop,
				marginRight,
				marginBottom,
				marginLeft
			}}
			{...props}
		>
			<div
				ref={(node: HTMLDivElement | null) => {
					if (node) {
						connect(drag(node))
						ref.current = node
					}
				}}
				style={{
					padding: '10px',
					border: '1px dashed #6366f1',
					background: 'rgba(99, 102, 241, 0.05)',
					position: 'relative'
				}}
			>
				<div style={{ position: 'relative', zIndex: 1 }}>
					<div
						className='tiptap-display'
						dangerouslySetInnerHTML={{ __html: html || '<div>Текстовый редактор</div>' }}
					/>
				</div>
			</div>
		</div>
	)
}

MjmlHtml.craft = {
	props: {
		html: '<div>Текстовый редактор</div>',
		marginTop: '0px',
		marginRight: '0px',
		marginBottom: '0px',
		marginLeft: '0px'
	},
	name: 'Текстовый редактор',
	related: {
		settings: MjmlHtmlSettings
	}
}
