import React from 'react'

import { COMPONENTS } from '../model/constants'
import type { ComponentGridProps } from '../model/types'

import { ComponentItem } from './ComponentItem'

export const ComponentLibrary: React.FC<Partial<ComponentGridProps>> = ({
	components = COMPONENTS
}) => {
	return (
		<div className='grid grid-cols-2 gap-1'>
			{components.map((item, i) => (
				<ComponentItem
					key={i}
					icon={item.icon}
					title={item.title}
					component={item.component}
					componentProps={item.componentProps}
					isCanvas={item.isCanvas}
				/>
			))}
		</div>
	)
}
