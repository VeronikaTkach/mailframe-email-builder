import { useEditorTemplateStore } from '@/entities/EditorTemplate'
import { Header } from '@/widgets/Header'
import { StorageModal } from '@/widgets/StorageWindow'

export const EditorView = () => {
	const { template, updateName, isStorageModalOpen, closeStorageModal } = useEditorTemplateStore()

	return (
		<div className='email-editor'>
			<Header
				templateName={template?.name || 'Название шаблона'}
				onTemplateNameChange={updateName}
			/>

			<StorageModal isOpen={isStorageModalOpen} onClose={closeStorageModal} />
		</div>
	)
}
