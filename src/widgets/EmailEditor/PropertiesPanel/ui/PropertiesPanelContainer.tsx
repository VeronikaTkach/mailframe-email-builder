import { Text } from '@consta/uikit/Text'
import React, { useState } from 'react'

import { ModulesLibrary } from '@/features/ModulesLibrary'

import { PROPERTIES_PANEL_TABS } from '../model/constants'
import type { PropertiesPanelTab } from '../model/types'

import { PropertiesPanel } from './PropertiesPanel'
import { PropertiesPanelTabs } from './PropertiesPanetTabs'

export const PropertiesPanelContainer: React.FC = () => {
	const [activeTab, setActiveTab] = useState<PropertiesPanelTab>(PROPERTIES_PANEL_TABS[0])

	return (
		<div className='flex h-full flex-col items-center border-gray-100 bg-white'>
			<PropertiesPanelTabs
				activeTab={activeTab}
				onTabChange={setActiveTab}
				tabs={PROPERTIES_PANEL_TABS}
			/>

			{activeTab.value === 'properties' ? (
				<PropertiesPanel />
			) : activeTab.value === 'variables' ? (
				<div className='flex w-full flex-1 overflow-y-auto'>
					<ModulesLibrary />
				</div>
			) : (
				<div className='flex h-full flex-col items-center justify-center text-gray-400'>
					<Text size='s'>Неизвестная вкладка</Text>
				</div>
			)}
		</div>
	)
}
