import { IconDraggable } from '@consta/icons/IconDraggable'
import { Text } from '@consta/uikit/Text'
import { Element, useEditor } from '@craftjs/core'
import React from 'react'

import type { ComponentItemProps } from '../model/types'

export const ComponentItem: React.FC<ComponentItemProps> = ({
	icon: Icon,
	title,
	component,
	componentProps = {},
	isCanvas,
	onClick
}) => {
	const { connectors } = useEditor()

	return (
		<div
			ref={ref => {
				if (ref && component) {
					if (React.isValidElement(component)) {
						connectors.create(ref, component)
					} else {
						const element = React.createElement(component, componentProps)
						const finalElement = isCanvas ? (
							<Element is={element.type} {...element.props} canvas />
						) : (
							element
						)
						connectors.create(ref, finalElement)
					}
				}
			}}
			className='group relative flex h-27 w-27 cursor-pointer flex-col items-center justify-between rounded-xl border border-gray-200 bg-white p-2 transition hover:shadow'
			onClick={onClick}
		>
			<div className='flex flex-1 flex-col items-center justify-center'>
				<div className='flex h-6 w-6 items-center justify-center'>
					<Icon size='m' className='text-[var(--primary)]' />
				</div>
				<Text size='s' weight='regular' align='center'>
					{title}
				</Text>
			</div>
			<div className='flex justify-center pb-2'>
				<IconDraggable size='s' className='rotate-90 transform text-gray-300' />
			</div>
		</div>
	)
}
