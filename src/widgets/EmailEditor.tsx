import type { SerializedNodes } from '@craftjs/core'
import { Editor } from '@craftjs/core'
import { useState } from 'react'

import { generateHtmlFromNodes } from '@/shared/lib'
import { EditorPanelWidthProvider, usePanelWidth } from '@/shared/lib/EditorPanelWidthContext'

import { RenderNodeWithToolbar } from '../features/NodeToolbar'

import { Canvas } from './Canvas/Canvas'
import { EditorTools } from './EditorTools'
import { ExportModal } from './ExportModal/ExportModal'
import { Header } from './Header/Header'
import { PreviewOverlay } from './PreviewOverlay'
import { PropertiesPanel } from './PropertiesPanel/PropertiesPanel'
import {
	Container,
	MjmlBlock,
	MjmlButton,
	MjmlColumn,
	MjmlHtml,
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

const RightPanel = () => {
	const { isWide } = usePanelWidth()
	const width = isWide ? 600 : 320
	return (
		<div
			style={{
				width,
				minWidth: width,
				maxWidth: width,
				transition: 'width 0.2s cubic-bezier(.4,0,.2,1)'
			}}
		>
			<PropertiesPanel />
		</div>
	)
}

const EmailEditor = () => {
	const [isExportModalOpen, setIsExportModalOpen] = useState(false)
	const [isPreviewMode, setIsPreviewMode] = useState(false)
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

	const togglePreviewMode = () => {
		setIsPreviewMode(!isPreviewMode)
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
				MjmlHtml,
				MjmlSocialBlock,
				MjmlSocialElement,
				MjmlBlock
			}}
		>
			<EditorPanelWidthProvider>
				<div className='email-editor'>
					<Header
						templateName={template?.name || 'Название шаблона'}
						onTemplateNameChange={updateName}
						onExport={handleExport}
					/>
					{isPreviewMode && (
						<PreviewOverlay
							htmlContent={template?.bodyHtml || '<div>Нет контента для предпросмотра</div>'}
							onClose={togglePreviewMode}
						/>
					)}
					{!isPreviewMode && (
						<div className='editor-content w-full'>
							<div className='w-[20vw]'>
								<Sidebar />
							</div>
							<div className='relative flex w-[60vw] flex-col'>
								<Canvas editorState={template?.editorState} />
								<EditorTools onPreviewClick={togglePreviewMode} />
							</div>
							<div className='w-[20vw]'>
								<RightPanel />
							</div>
						</div>
					)}
				</div>
			</EditorPanelWidthProvider>

			<ExportModal isOpen={isExportModalOpen} onClose={() => setIsExportModalOpen(false)} />
		</Editor>
	)
}

export default EmailEditor
