import type { SerializedNodes } from '@craftjs/core'
import { Editor } from '@craftjs/core'

import { SaveModuleModal } from '@/features/ModulesLibrary'
import { RenderNodeWithToolbar } from '@/features/NodeToolbar'

import { generateHtmlFromNodes } from '@/shared/lib'

import { Canvas } from './Canvas'
import { EditorTools } from './EditorTools'
import { PropertiesPanel } from './PropertiesPanel'
import { Sidebar } from './Sidebar'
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

const EmailEditor = () => {
	const {
		template,
		updateEditorState,
		updateBodyHtml,
		isSaveModuleModalOpen,
		nodeIdToSave,
		closeSaveModuleModal,
		openPreview
	} = useEditorTemplateStore()

	const handleNodesChange = (query: { getSerializedNodes: () => SerializedNodes }) => {
		const serializedNodes = query.getSerializedNodes()
		updateEditorState(serializedNodes)

		const bodyHtml = generateHtmlFromNodes(serializedNodes)
		updateBodyHtml(bodyHtml)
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
			<div className='editor-content w-full'>
				<div className='w-[20vw]'>
					<Sidebar />
				</div>
				<div className='relative flex flex-1 flex-col'>
					<Canvas editorState={template?.editorState} />
					<EditorTools onPreviewClick={openPreview} />
				</div>
				<PropertiesPanel />
			</div>

			<SaveModuleModal
				isOpen={isSaveModuleModalOpen}
				nodeId={nodeIdToSave}
				onClose={closeSaveModuleModal}
			/>
		</Editor>
	)
}

export default EmailEditor
