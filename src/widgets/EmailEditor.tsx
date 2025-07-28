import type { SerializedNodes } from '@craftjs/core'
import { Editor } from '@craftjs/core'
import { useEffect, useState } from 'react'

import { generateHtmlFromNodes } from '@/shared/lib'

import { RenderNodeWithToolbar } from '../features/NodeToolbar'

import { Canvas } from './Canvas/Canvas'
import { ExportModal } from './ExportModal/ExportModal'
import { Header } from './Header/Header'
import { HeaderTools } from './HeaderTools/HeaderTools'
import { PropertiesPanel } from './PropertiesPanel/PropertiesPanel'
import { Sidebar } from './Sidebar/Sidebar'
import {
	Container,
	MjmlBlock,
	MjmlButton,
	MjmlColumn,
	MjmlImage,
	MjmlSection,
	MjmlSocialBlock,
	MjmlSocialElement,
	MjmlSpacer,
	MjmlText,
	MjmlWrapper
} from '@/entities/EditorBlocks'
import { useEditorTemplateStore } from '@/entities/EditorTemplate'

const EmailEditor = () => {
	const [isExportModalOpen, setIsExportModalOpen] = useState(false)
	const [editorKey, setEditorKey] = useState(0)
	const { template, updateName, updateEditorState, updateBodyHtml } = useEditorTemplateStore()

	// Полная очистка всех данных CraftJS
	useEffect(() => {
		// Очищаем localStorage
		Object.keys(localStorage).forEach(key => {
			if (key.includes('craft') || key.includes('editor')) {
				localStorage.removeItem(key)
			}
		})

		// Очищаем sessionStorage
		Object.keys(sessionStorage).forEach(key => {
			if (key.includes('craft') || key.includes('editor')) {
				sessionStorage.removeItem(key)
			}
		})
		// Принудительно пересоздаем редактор
		setEditorKey(prevKey => prevKey + 1)
	}, [])

	const handleNodesChange = (query: { getSerializedNodes: () => SerializedNodes }) => {
		const serializedNodes = query.getSerializedNodes()
		updateEditorState(serializedNodes)

		const bodyHtml = generateHtmlFromNodes(serializedNodes)
		updateBodyHtml(bodyHtml)
	}

	const handleExport = () => {
		setIsExportModalOpen(true)
	}

	return (
		<Editor
			key={editorKey}
			onRender={RenderNodeWithToolbar}
			onNodesChange={handleNodesChange}
			resolver={{
				Container,
				MjmlText,
				MjmlButton,
				MjmlWrapper,
				MjmlSection,
				MjmlColumn,
				MjmlImage,
				MjmlSpacer,
				MjmlSocialBlock,
				MjmlSocialElement,
				MjmlBlock
			}}
		>
			<div className='email-editor'>
				<Header
					templateName={template?.name || 'Название шаблона'}
					onTemplateNameChange={updateName}
					onExport={handleExport}
				/>

				<div className='editor-content'>
					<Sidebar />
					<div className='flex w-[60vw] flex-col'>
						<HeaderTools />
						<Canvas editorState={template?.editorState} />
					</div>
					<PropertiesPanel />
				</div>
			</div>

			<ExportModal isOpen={isExportModalOpen} onClose={() => setIsExportModalOpen(false)} />
		</Editor>
	)
}

export default EmailEditor
