import { Text } from '@consta/uikit/Text'
import React, { useState } from 'react'

import { ComponentGrid } from '@/features/ComponentLibrary'
import { ModulesList } from '@/features/ModulesLibrary'

import { SIDEBAR_TABS } from '../model/constants'
import type { SidebarTab } from '../model/types'

import { SidebarTabs } from './SidebarTabs'

export const Sidebar: React.FC = () => {
	const [activeTab, setActiveTab] = useState<SidebarTab>(SIDEBAR_TABS[0])

	return (
		<div className='flex min-h-screen flex-col items-center border-gray-100 bg-white'>
			<SidebarTabs activeTab={activeTab} onTabChange={setActiveTab} tabs={SIDEBAR_TABS} />

			<div className='flex-1 px-3 py-2'>
				{activeTab.value === 'content' ? (
					<ComponentGrid />
				) : activeTab.value === 'modules' ? (
					<ModulesList />
				) : (
					<div className='flex h-full flex-col items-center justify-center text-gray-400'>
						<Text size='s'>Неизвестная вкладка</Text>
					</div>
				)}
			</div>
		</div>
	)
}
