import { useUploadFiles } from '../model/useUploadFiles'

import { UploadFilesModal } from './UploadFilesModal'

interface UploadFilesContainerProps {
	isOpen: boolean
	onClose: () => void
}

export const UploadFilesContainer = ({ isOpen, onClose }: UploadFilesContainerProps) => {
	const {
		loading,
		files,
		error,
		handleDropFiles,
		handleRemoveFile,
		handleUploadFiles,
		closeModal
	} = useUploadFiles()

	const handleClose = () => {
		closeModal()
		onClose()
	}

	return (
		<UploadFilesModal
			isOpen={isOpen}
			onClose={handleClose}
			loading={loading}
			files={files}
			error={error}
			onDropFiles={handleDropFiles}
			onRemoveFile={handleRemoveFile}
			onUpload={handleUploadFiles}
		/>
	)
}
