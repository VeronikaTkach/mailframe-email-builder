import type { SerializedNodes } from '@craftjs/core'
import { Editor } from '@craftjs/core'
import { useState } from 'react'

import { generateHtmlFromNodes } from '@/shared/lib'

import { RenderNodeWithToolbar } from '../features/NodeToolbar'

import { Canvas } from './Canvas/Canvas'
import { ExportModal } from './ExportModal/ExportModal'
import { Header } from './Header/Header'
import { HeaderTools } from './HeaderTools/HeaderTools'
import { PropertiesPanel } from './PropertiesPanel/PropertiesPanel'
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
import { Sidebar } from '@/widgets/Sidebar'

const EmailEditor = () => {
	const [isExportModalOpen, setIsExportModalOpen] = useState(false)
	const { template, updateName, updateEditorState, updateBodyHtml } = useEditorTemplateStore()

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

				<div className='editor-content w-full'>
					<div className='w-[20vw]'>
						<Sidebar />
					</div>
					<div className='flex w-[60vw] flex-col'>
						<HeaderTools />
						<Canvas editorState={template?.editorState} />
					</div>
					<div className='w-[20vw]'>
						<PropertiesPanel />
					</div>
				</div>
			</div>

			<ExportModal isOpen={isExportModalOpen} onClose={() => setIsExportModalOpen(false)} />
		</Editor>
	)
}

export default EmailEditor
