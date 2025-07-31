import { Card } from '@consta/uikit/Card'
import { Text } from '@consta/uikit/Text'
import { useFlag } from '@consta/uikit/useFlag'
import React from 'react'

import { MOCK_MODULES } from '../model/constants'
import type { Module, ModulesListProps } from '../model/types'

export const ModulesList: React.FC<ModulesListProps> = ({ onModuleSelect }) => {
	const [modules] = React.useState<Module[]>(MOCK_MODULES)

	if (modules.length === 0) {
		return (
			<div className='flex h-full flex-col items-center justify-center px-3 py-2 text-gray-400'>
				<Text size='s' view='secondary'>
					Пока нет модулей
				</Text>
			</div>
		)
	}

	return (
		<div className='flex flex-col gap-2 p-2'>
			{modules.map(module => (
				<ModuleCard key={module.id} module={module} onSelect={onModuleSelect} />
			))}
		</div>
	)
}

interface ModuleCardProps {
	module: Module
	onSelect?: (module: Module) => void
}

const ModuleCard: React.FC<ModuleCardProps> = ({ module, onSelect }) => {
	const [, { on, off }] = useFlag(false)

	return (
		<Card
			className='cursor-pointer transition-shadow hover:shadow-md'
			verticalSpace='s'
			horizontalSpace='s'
			onMouseEnter={on}
			onMouseLeave={off}
			onClick={() => onSelect?.(module)}
		>
			<div className='flex items-center gap-3'>
				{module.thumbnail && (
					<div className='h-12 w-12 overflow-hidden rounded bg-gray-100'>
						<img src={module.thumbnail} alt={module.name} className='h-full w-full object-cover' />
					</div>
				)}
				<div>
					<Text size='m' weight='bold'>
						{module.name}
					</Text>
					{module.description && (
						<Text size='xs' view='secondary'>
							{module.description}
						</Text>
					)}
				</div>
			</div>
		</Card>
	)
}
