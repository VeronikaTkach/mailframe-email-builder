import { useEditorTemplateStore } from '@/entities/EditorTemplate'
import EmailEditor from '@/widgets/EmailEditor'
import { Header } from '@/widgets/Header'
import { StorageModal } from '@/widgets/StorageWindow'

export const EditorView = () => {
	const { template, updateName, isStorageModalOpen, closeStorageModal } = useEditorTemplateStore()

	return (
		<div className='email-editor'>
			{/* Header */}
			<Header
				templateName={template?.name || 'Название шаблона'}
				onTemplateNameChange={updateName}
			/>
			{/* EmailEditor */}
			<EmailEditor />
			{/* StorageModal */}
			<StorageModal isOpen={isStorageModalOpen} onClose={closeStorageModal} />
		</div>
	)
}
