import { IconClose } from '@consta/icons/IconClose'
import { IconCopy } from '@consta/icons/IconCopy'
import { IconTrash } from '@consta/icons/IconTrash'
import { Button } from '@consta/uikit/Button'
import { Text } from '@consta/uikit/Text'
import { useEditor } from '@craftjs/core'
import React from 'react'

import { CanvasSettingsPanel } from './CanvasSettingsPanel'

// Универсальная функция для получения имени компонента
function getNodeDisplayName(node: any) {
	const type = node.data.type
	if (typeof type === 'function' && type.craft?.name) {
		return type.craft.name
	}
	if (typeof type === 'object' && type?.resolvedName) {
		return type.resolvedName
	}
	if (typeof type === 'string') {
		return type
	}
	return 'Компонент'
}

export const PropertiesPanel: React.FC = () => {
	const { selected, actions, query } = useEditor(state => {
		const [currentNodeId] = state.events.selected || []
		let selected
		if (currentNodeId && state.nodes[currentNodeId]) {
			const node = state.nodes[currentNodeId]
			selected = {
				id: currentNodeId,
				name: getNodeDisplayName(node),
				settings: node.related?.settings
			}
		}
		return { selected }
	})

	// Проверка: если выбран именно корневой контейнер (canvas)
	const isCanvas =
		selected &&
		(selected.id === 'ROOT_CANVAS' || selected.id === 'ROOT' || selected.name === 'Container')

	return (
		<div className='editor-properties'>
			{selected ? (
				<div className='p-4'>
					<div className='mb-6 flex items-center justify-between'>
						<Text size='l' weight='medium'>
							{isCanvas ? 'Дизайн' : selected.name}
						</Text>
						{!isCanvas && (
							<div className='flex items-center space-x-2'>
								<Button
									view='ghost'
									size='xs'
									iconLeft={IconCopy}
									onClick={() => {
										if (!selected) return
										const nodeTree = query.node(selected.id).toNodeTree()
										const parent = query.node(selected.id).get().data.parent
										if (parent && nodeTree) {
											actions.addNodeTree(nodeTree, parent)
										}
									}}
									title='Копировать'
								/>

								<Button
									view='ghost'
									size='xs'
									iconLeft={IconTrash}
									onClick={() => {
										if (!selected) return
										actions.delete(selected.id)
										actions.selectNode('ROOT')
									}}
									title='Удалить'
								/>

								<Button
									view='ghost'
									size='xs'
									iconLeft={IconClose}
									onClick={() => actions.selectNode('ROOT')}
									title='Закрыть'
								/>
							</div>
						)}
					</div>
					<div className='space-y-4'>
						{isCanvas ? (
							<CanvasSettingsPanel />
						) : (
							selected.settings && React.createElement(selected.settings)
						)}
					</div>
				</div>
			) : (
				<div className='p-4'>
					<div className='py-16 text-center'>
						<div className='mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100'>
							{/* ... */}
						</div>
						<Text size='m' weight='medium' className='mb-2 block'>
							Выберите элемент
						</Text>
						<Text size='s' view='secondary'>
							Кликните на элемент в области редактирования, чтобы настроить его свойства
						</Text>
					</div>
				</div>
			)}
		</div>
	)
}
