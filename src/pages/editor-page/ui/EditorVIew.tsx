import { useEditorTemplateStore } from '@/entities/EditorTemplate'
import { EmailEditor } from '@/widgets/EmailEditor'
import { Header } from '@/widgets/Header'
import { PreviewOverlay } from '@/widgets/PreviewOverlay'
import { StorageModal } from '@/widgets/StorageWindow'

export const EditorView = () => {
	const {
		template,
		updateName,
		isStorageModalOpen,
		closeStorageModal,
		isPreviewMode,
		closePreview
	} = useEditorTemplateStore()

	return (
		<div className='email-editor'>
			{/* Header */}
			<Header
				templateName={template?.name || 'Название шаблона'}
				onTemplateNameChange={updateName}
			/>
			{/* PreviewOverlay */}
			{isPreviewMode && (
				<PreviewOverlay
					htmlContent={template?.bodyHtml || '<div>Нет контента для предпросмотра</div>'}
					onClose={closePreview}
				/>
			)}
			{/* EmailEditor */}
			{!isPreviewMode && <EmailEditor />}
			{/* StorageModal */}
			<StorageModal isOpen={isStorageModalOpen} onClose={closeStorageModal} />
		</div>
	)
}
