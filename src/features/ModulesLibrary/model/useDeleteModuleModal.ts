import { useCallback } from 'react'

import { useReusableBlocksStore } from '@/entities/ReusableBlocks'

interface UseDeleteModuleModalProps {
	moduleId: string
	onClose: () => void
}

export const useDeleteModuleModal = ({ moduleId, onClose }: UseDeleteModuleModalProps) => {
	const { removeBlock } = useReusableBlocksStore()

	const handleConfirmDelete = useCallback(() => {
		removeBlock(moduleId)
		onClose()
	}, [removeBlock, moduleId, onClose])

	return {
		handleConfirmDelete
	}
}
