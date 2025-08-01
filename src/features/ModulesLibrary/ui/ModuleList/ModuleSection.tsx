import { Text } from '@consta/uikit/Text'
import React from 'react'

import type { Module } from '../../model/types'

import { ModuleCard } from './ModuleCard'

interface ModuleSectionProps {
	title: string
	count: number
	modules: Module[]
	onSelect: (module: Module) => void
}

export const ModuleSection: React.FC<ModuleSectionProps> = ({
	title,
	count,
	modules,
	onSelect
}) => {
	return (
		<section>
			<div className='mt-4 mb-2 flex items-center justify-between'>
				<Text size='m' view='primary' weight='semibold'>
					{title}
				</Text>
				<Text size='s' view='secondary'>
					{count}
				</Text>
			</div>
			<div className='mb-3 border-b border-gray-200' />
			<div className='flex flex-wrap gap-2'>
				{modules.map(module => (
					<ModuleCard key={module.id} module={module} onSelect={onSelect} />
				))}
			</div>
		</section>
	)
}
