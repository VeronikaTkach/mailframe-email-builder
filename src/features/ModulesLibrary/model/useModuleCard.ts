import { useFlag } from '@consta/uikit/useFlag'
import { useCallback, useRef, useState } from 'react'

import type { Module } from './types'
import { useReusableBlocksStore } from '@/entities/ReusableBlocks'

interface UseModuleCardProps {
	module: Module
}

export const useModuleCard = ({ module }: UseModuleCardProps) => {
	const [isHovered, { on, off }] = useFlag(false)
	const { toggleFavoriteBlock } = useReusableBlocksStore()

	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
	const [isEditModalOpen, setIsEditModalOpen] = useState(false)

	const menuAnchorRef = useRef<HTMLButtonElement>(null)

	const handleFavoriteClick = useCallback(
		(e: React.MouseEvent) => {
			e.stopPropagation()
			toggleFavoriteBlock(module.id)
			setIsMenuOpen(false)
		},
		[module.id, toggleFavoriteBlock]
	)

	const handleEditClick = useCallback((e: React.MouseEvent) => {
		e.stopPropagation()
		setIsEditModalOpen(true)
		setIsMenuOpen(false)
	}, [])

	const handleDeleteClick = useCallback((e: React.MouseEvent) => {
		e.stopPropagation()
		setIsMenuOpen(false)
		setIsDeleteModalOpen(true)
	}, [])

	return {
		isHovered,
		isMenuOpen,
		isDeleteModalOpen,
		isEditModalOpen,
		menuAnchorRef,
		on,
		off,
		setIsMenuOpen,
		setIsDeleteModalOpen,
		setIsEditModalOpen,
		handleFavoriteClick,
		handleEditClick,
		handleDeleteClick
	}
}
