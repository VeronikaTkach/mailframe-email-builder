import type { Node, UserComponent } from '@craftjs/core'
import { useNode } from '@craftjs/core'

import type { MjmlSocialBlockProps } from './MjmlSocialBlock.types'
import { MjmlSocialBlockSettings } from './MjmlSocialBlockSettings'

export const MjmlSocialBlock: UserComponent<MjmlSocialBlockProps> = ({
	align,
	children,
	...props
}) => {
	const {
		connectors: { connect, drag }
	} = useNode()

	const justifyContent = align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center'

	return (
		<div
			{...props}
			ref={ref => {
				if (ref) connect(drag(ref))
			}}
			style={{
				display: 'flex',
				justifyContent,
				gap: '10px',
				padding: '10px 0',
				minHeight: '40px',
				border: '1px dashed #ccc'
			}}
		>
			{children}
		</div>
	)
}

MjmlSocialBlock.craft = {
	props: {
		align: 'center'
	},
	related: {
		settings: MjmlSocialBlockSettings
	},
	name: 'Соцсети',
	rules: {
		canMoveIn: (nodes: Node[]) =>
			nodes.every(node => {
				const displayName =
					node.data.type && typeof node.data.type !== 'string' && 'displayName' in node.data.type
						? node.data.type.displayName
						: undefined
				return displayName === 'Иконка соцсети'
			})
	}
}
