import { IconEdit } from '@consta/icons/IconEdit'
import { IconFavoriteFilled } from '@consta/icons/IconFavoriteFilled'
import { IconFavoriteStroked } from '@consta/icons/IconFavoriteStroked'
import { IconKebab } from '@consta/icons/IconKebab'
import { IconTrash } from '@consta/icons/IconTrash'
import { Button } from '@consta/uikit/Button'
import { Card } from '@consta/uikit/Card'
import { ContextMenu } from '@consta/uikit/ContextMenu'
import { Text } from '@consta/uikit/Text'
import { useEditor } from '@craftjs/core'
import { Star } from 'lucide-react'
import React, { createElement, memo, useEffect, useMemo, useRef, useState } from 'react'

import { DeleteModuleModal } from '../../DeleteModule'
import { EditModuleModal } from '../../EditModule'
import type { Module } from '../../model/types'
import { useModuleCard } from '../../model/useModuleCard'

import { MjmlSpacer } from '@/entities/EditorBlocks'

interface ModuleCardProps {
	module: Module
}

export type ModuleCardMenuItem = {
	label: string
	leftIcon?: import('@consta/icons/Icon').IconComponent
	onClick: (e: React.MouseEvent) => void
	disabled?: boolean
	status?: 'alert'
}

const ModuleCardComponent: React.FC<ModuleCardProps> = props => {
	const { module } = props
	const {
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
	} = useModuleCard({ module })

	// DnD overlay setup
	const { connectors } = useEditor()
	const overlayRef = useRef<HTMLDivElement | null>(null)
	useEffect(() => {
		const el = overlayRef.current
		if (el) {
			type SpacerProps = {
				thickness: string
				lineStyle: 'solid' | 'dashed' | 'dotted'
				color: string
				__moduleId?: string
			}
			const placeholder = createElement(MjmlSpacer as React.ComponentType<SpacerProps>, {
				thickness: '0px',
				lineStyle: 'solid',
				color: 'transparent',
				__moduleId: module.id
			})
			connectors.create(el, placeholder)
		}
	}, [connectors, module.id])

	const [isImageLoaded, setIsImageLoaded] = useState(false)
	const [hasImageError, setHasImageError] = useState(false)

	const menuItems: ModuleCardMenuItem[] = useMemo(() => {
		const items: ModuleCardMenuItem[] = [
			{
				label: module.isFavorite ? 'Убрать из избранного' : 'В избранное',
				leftIcon: module.isFavorite ? IconFavoriteFilled : IconFavoriteStroked,
				onClick: handleFavoriteClick
			}
		]

		if (!module.isSystem) {
			items.push(
				{
					label: 'Редактировать',
					leftIcon: IconEdit,
					onClick: handleEditClick
				},
				{
					label: 'Удалить',
					leftIcon: IconTrash,
					onClick: handleDeleteClick,
					status: 'alert'
				}
			)
		}

		return items
	}, [module.isFavorite, module.isSystem, handleFavoriteClick, handleEditClick, handleDeleteClick])

	return (
		<>
			<Card
				className='group relative w-full overflow-hidden rounded-md border border-gray-200 p-0 shadow-sm transition-all duration-300 hover:-translate-y-[1px] hover:border-gray-300 hover:shadow-lg'
				onMouseEnter={on}
				onMouseLeave={off}
			>
				<div
					className='relative w-full'
					style={!isImageLoaded ? { aspectRatio: '16 / 9' } : undefined}
				>
					{!isImageLoaded && !hasImageError && (
						<div className='absolute inset-0 animate-pulse'>
							<div className='h-full w-full rounded bg-gray-200' />
						</div>
					)}

					{module.thumbnail && !hasImageError ? (
						<img
							src={module.thumbnail}
							alt={module.name}
							className={`block w-full transition-opacity duration-300 ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
							loading='lazy'
							decoding='async'
							onLoad={() => setIsImageLoaded(true)}
							onError={() => setHasImageError(true)}
						/>
					) : (
						<div
							className='flex w-full items-center justify-center bg-gray-100'
							style={{ aspectRatio: '16 / 9' }}
						>
							<Text view='ghost' size='s'>
								Нет превью
							</Text>
						</div>
					)}

					{module.isFavorite && (
						<div className='absolute top-2 left-2'>
							<Star size={16} fill='#FFD700' color='#FFD700' />
						</div>
					)}

					{(isHovered || isMenuOpen) && (
						<div className='absolute top-2 right-2 z-20'>
							<Button
								ref={menuAnchorRef}
								onlyIcon
								iconLeft={IconKebab}
								view='clear'
								size='s'
								onClick={e => {
									e.stopPropagation()
									setIsMenuOpen(!isMenuOpen)
								}}
								className='text-gray-600 hover:text-gray-900'
								style={{ boxShadow: '0px 2px 8px 0px rgba(0,32,51,0.16)' }}
							/>
							<ContextMenu
								className='z-100'
								size='xs'
								direction='rightStartUp'
								isOpen={isMenuOpen}
								items={menuItems}
								getItemLabel={item => item.label}
								getItemLeftIcon={item => item.leftIcon}
								getItemStatus={(item: ModuleCardMenuItem) => item.status}
								onItemClick={(item, { e }) => item.onClick(e)}
								anchorRef={menuAnchorRef as React.RefObject<HTMLElement>}
								onClickOutside={() => setIsMenuOpen(false)}
							/>
						</div>
					)}

					<div
						ref={overlayRef}
						className='absolute inset-0 z-10 cursor-grab'
						style={{ pointerEvents: isMenuOpen ? 'none' : 'auto' }}
					/>
				</div>
			</Card>

			<DeleteModuleModal
				isOpen={isDeleteModalOpen}
				moduleName={module.name}
				moduleId={module.id}
				onClose={() => setIsDeleteModalOpen(false)}
			/>
			<EditModuleModal
				isOpen={isEditModalOpen}
				module={module}
				onClose={() => setIsEditModalOpen(false)}
			/>
		</>
	)
}

export const ModuleCard = memo(ModuleCardComponent)
