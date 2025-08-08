// MjmlSocialBlock.tsx
import type { UserComponent } from '@craftjs/core'
import { useNode } from '@craftjs/core'

import type { MjmlSocialBlockProps } from './MjmlSocialBlock.types'
import { MjmlSocialBlockSettings } from './MjmlSocialBlockSettings'

export const MjmlSocialBlock: UserComponent<MjmlSocialBlockProps> = ({
	items = [],
	size = 32,
	gap = 10,
	align = 'left',
	paddingTop = '0px',
	paddingRight = '0px',
	paddingBottom = '0px',
	paddingLeft = '0px',
	background = 'transparent'
}) => {
	const {
		connectors: { connect, drag }
	} = useNode()

	const justifyContent =
		align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start'

	return (
		<div
			ref={ref => {
				if (ref) connect(drag(ref))
			}}
			style={{
				display: 'flex',
				justifyContent,
				gap: `${gap}px`,
				paddingTop,
				paddingRight,
				paddingBottom,
				paddingLeft,
				background
			}}
		>
			{items.map(({ id, href, src, name }) => (
				<a
					key={id}
					href={href || '#'}
					target='_blank'
					rel='noopener noreferrer'
					title={name || ''}
					style={{ display: 'inline-block' }}
				>
					<img src={src} alt={name || 'social'} style={{ width: size, height: size }} />
				</a>
			))}
		</div>
	)
}

MjmlSocialBlock.craft = {
	props: {
		items: [
			{
				id: 'tw',
				name: 'Twitter',
				href: 'https://x.com/',
				src: 'https://cdn-icons-png.flaticon.com/512/733/733579.png'
			}
		],
		size: 32,
		gap: 10,
		align: 'left',
		background: '#FFFFFF',
		paddingTop: '0px',
		paddingRight: '0px',
		paddingBottom: '0px',
		paddingLeft: '0px',
		selectedIndex: 0
	},
	related: {
		settings: MjmlSocialBlockSettings
	},
	name: 'Соцсети'
}
