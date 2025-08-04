import type { IconComponent } from '@consta/icons/Icon'
import { IconEdit } from '@consta/icons/IconEdit'
import { IconFavoriteFilled } from '@consta/icons/IconFavoriteFilled'
import { IconFavoriteStroked } from '@consta/icons/IconFavoriteStroked'
import { IconKebab } from '@consta/icons/IconKebab'
import { IconTrash } from '@consta/icons/IconTrash'
import { Button } from '@consta/uikit/Button'
import { Card } from '@consta/uikit/Card'
import { ContextMenu } from '@consta/uikit/ContextMenu'
import { Text } from '@consta/uikit/Text'
import type React from 'react'
import { memo, useMemo } from 'react'

import type { Module } from '../../model/types'
import { useModuleCard } from '../../model/useModuleCard'

import { DeleteModuleModal } from './DeleteModuleModal'
import { EditModuleModal } from './EditModuleModal'

interface ModuleCardProps {
	module: Module
	onSelect?: (module: Module) => void
}

type MenuItem = {
	label: string
	leftIcon?: IconComponent
	onClick: (e: React.MouseEvent) => void
	disabled?: boolean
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
		handleAddClick,
		handleFavoriteClick,
		handleEditClick,
		handleDeleteClick
	} = useModuleCard(props)

	const menuItems = useMemo(() => {
		const items: MenuItem[] = [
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
					onClick: handleDeleteClick
				}
			)
		}
		return items
	}, [module.isFavorite, module.isSystem, handleFavoriteClick, handleEditClick, handleDeleteClick])

	return (
		<>
			<Card
				className='group relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg'
				verticalSpace='s'
				horizontalSpace='s'
				onMouseEnter={on}
				onMouseLeave={off}
			>
				{/* Base Image */}
				{module.thumbnail ? (
					<img src={module.thumbnail} alt={module.name} className='h-full w-full object-cover' />
				) : (
					<div className='flex h-full w-full items-center justify-center bg-gray-100'>
						<Text view='ghost' size='s'>
							Нет превью
						</Text>
					</div>
				)}

				{/* Hover Overlay */}
				<div
					className={`absolute inset-0 bg-black/10 transition-opacity duration-300 ${
						isHovered ? 'opacity-100' : 'opacity-0'
					}`}
				/>

				{/* Hover Content */}
				<div
					className={`absolute inset-0 text-white transition-opacity duration-300 ${
						isHovered ? 'opacity-100' : 'opacity-0'
					}`}
				>
					{/* Меню в правом верхнем углу */}
					<div className='absolute top-4 right-4'>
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
							className='text-white'
						/>
						<ContextMenu
							className='z-100'
							size='xs'
							direction='rightStartUp'
							isOpen={isMenuOpen}
							items={menuItems}
							getItemLabel={item => item.label}
							getItemLeftIcon={item => item.leftIcon}
							onItemClick={(item, { e }) => item.onClick(e)}
							anchorRef={menuAnchorRef as React.RefObject<HTMLElement>}
							onClickOutside={() => setIsMenuOpen(false)}
						/>
					</div>

					{/* Кнопка "Добавить" в центре */}
					<div className='pointer-events-none absolute inset-0 flex items-center justify-center'>
						<Button
							label='Добавить'
							view='primary'
							size='s'
							onClick={handleAddClick}
							className='pointer-events-auto'
						/>
					</div>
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
