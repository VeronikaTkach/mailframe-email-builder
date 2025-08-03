import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { type TemplateListItemDto } from '../api'

import { useTemplatesStore } from './templates.store'

export function useTemplateCard(template: TemplateListItemDto) {
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 })
	const menuButtonRef = useRef<HTMLButtonElement>(null)
	const menuRef = useRef<HTMLDivElement>(null)
	const navigate = useNavigate()

	const {
		toggleFavorite,
		duplicateTemplate,
		openPreviewModal,
		openSendTestModal,
		openDeleteConfirmModal
	} = useTemplatesStore()

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				isMenuOpen &&
				menuRef.current &&
				!menuRef.current.contains(event.target as Node) &&
				menuButtonRef.current &&
				!menuButtonRef.current.contains(event.target as Node)
			) {
				setIsMenuOpen(false)
			}
		}

		document.addEventListener('mousedown', handleClickOutside)
		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [isMenuOpen])

	const handleCardClick = async () => {
		if (template.isSystem) {
			const newTemplate = await duplicateTemplate(template.id)
			if (newTemplate) {
				navigate(`/templates/${newTemplate.id}`)
			}
		} else {
			navigate(`/templates/${template.id}`)
		}
	}

	const handleFavoriteClick = (e: React.MouseEvent) => {
		e.stopPropagation()
		toggleFavorite(template.id)
	}

	const handleMenuClick = (e: React.MouseEvent) => {
		e.stopPropagation()
		if (menuButtonRef.current) {
			const rect = menuButtonRef.current.getBoundingClientRect()
			setMenuPosition({
				x: rect.left,
				y: rect.bottom + 5
			})
			setIsMenuOpen(prev => !prev)
		}
	}

	const menuItems = [
		{
			label: 'Открыть',
			onClick: () => {
				navigate(`/templates/${template.id}`)
				setIsMenuOpen(false)
			}
		},
		{
			label: 'Копировать',
			onClick: async () => {
				await duplicateTemplate(template.id)
				setIsMenuOpen(false)
			}
		},
		{
			label: 'Просмотр',
			onClick: () => {
				openPreviewModal(template.id)
				setIsMenuOpen(false)
			}
		},
		{
			label: 'Отправить тестовое письмо',
			onClick: () => {
				openSendTestModal(template.id)
				setIsMenuOpen(false)
			}
		}
	]

	if (template.isOwner) {
		menuItems.push({
			label: 'Удалить',
			onClick: () => {
				openDeleteConfirmModal(template.id)
				setIsMenuOpen(false)
			}
		})
	}

	return {
		menuRef,
		menuButtonRef,
		isMenuOpen,
		menuPosition,
		menuItems,
		handleCardClick,
		handleFavoriteClick,
		handleMenuClick
	}
}
