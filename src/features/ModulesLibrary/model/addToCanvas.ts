import type { SerializedNodes } from '@craftjs/core'
import { useEditor } from '@craftjs/core'

import { replaceAllIdsExceptRoot } from '@/shared/lib'

type EditorActions = ReturnType<typeof useEditor>['actions']
type EditorQuery = ReturnType<typeof useEditor>['query']

export const addToCanvas = (
	blockContent: SerializedNodes,
	actions: EditorActions,
	query: EditorQuery
): void => {
	try {
		const nodesWithNewIds = replaceAllIdsExceptRoot(blockContent)

		const savedRootNode = nodesWithNewIds.ROOT
		if (!savedRootNode || !savedRootNode.nodes || savedRootNode.nodes.length === 0) {
			console.error('Нет дочерних узлов в сохраненном блоке')
			return
		}

		const blockContentIds = savedRootNode.nodes
		const currentState = query.getSerializedNodes()
		const currentRoot = currentState.ROOT

		if (!currentRoot) {
			console.error('ROOT узел холста не найден')
			return
		}

		const nodesToAdd: SerializedNodes = {}
		Object.entries(nodesWithNewIds).forEach(([id, node]) => {
			if (id !== 'ROOT') {
				nodesToAdd[id] = { ...node }
			}
		})

		blockContentIds.forEach((nodeId: string) => {
			if (nodesToAdd[nodeId]) {
				nodesToAdd[nodeId].parent = 'ROOT'
			}
		})

		const finalNodes: SerializedNodes = {
			...currentState,
			...nodesToAdd,
			ROOT: {
				...currentRoot,
				nodes: [...(currentRoot.nodes || []), ...blockContentIds]
			}
		}

		actions.deserialize(finalNodes)
	} catch (error) {
		console.error('Ошибка добавления блока на холст:', error)
	}
}
