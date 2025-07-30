import { IconDots } from '@consta/icons/IconDots'
import { IconFavoriteFilled } from '@consta/icons/IconFavoriteFilled'
import { IconFavoriteStroked } from '@consta/icons/IconFavoriteStroked'
import { Card } from '@consta/uikit/Card'
import { Text } from '@consta/uikit/Text'
import { forwardRef } from 'react'
import ReactDOM from 'react-dom'

import { type TemplateListItemDto } from '../api'
import { useTemplateCard } from '../model/useTemplateCard'

interface TemplateCardProps {
	template: TemplateListItemDto
}

export const TemplateCard = forwardRef<HTMLDivElement, TemplateCardProps>(({ template }, ref) => {
	const {
		menuRef,
		menuButtonRef,
		isMenuOpen,
		menuPosition,
		menuItems,
		handleCardClick,
		handleFavoriteClick,
		handleMenuClick
	} = useTemplateCard(template)

	return (
		<>
			<Card
				className='flex h-full flex-col overflow-hidden transition-all duration-200 ease-in-out hover:-translate-y-1 hover:shadow-xl'
				ref={ref}
				onClick={handleCardClick}
			>
				<div className='relative w-full' style={{ paddingBottom: '120%' }}>
					<div className='absolute inset-0'>
						{template.previewUrl ? (
							<img
								src={`${template.previewUrl}?v=${Date.now()}`}
								alt={template.name}
								className='h-full w-full object-contain'
							/>
						) : (
							<div className='flex h-full w-full items-center justify-center bg-gray-100'>
								<div className='flex flex-col items-center justify-center p-4'>
									<Text view='ghost' size='s' className='mt-2'>
										Нет превью
									</Text>
								</div>
							</div>
						)}
						<button
							className='absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md transition-all hover:bg-gray-50'
							onClick={handleFavoriteClick}
							title={template.isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
						>
							{template.isFavorite ? (
								<IconFavoriteFilled size='m' view='primary' className='text-yellow-400' />
							) : (
								<IconFavoriteStroked size='m' view='ghost' />
							)}
						</button>
					</div>
				</div>

				<div className='flex items-start justify-between p-2'>
					<div className='flex-grow pr-2'>
						<Text view='primary' size='s' weight='bold' className='line-clamp-2'>
							{template.name}
						</Text>
						<Text view='secondary' size='xs' className='mt-1'>
							{new Date(template.updatedAt).toLocaleDateString('ru-RU')}
						</Text>
					</div>
					<button
						ref={menuButtonRef}
						className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white transition-all hover:bg-gray-100'
						onClick={handleMenuClick}
						title='Действия'
					>
						<IconDots size='s' view='ghost' />
					</button>
				</div>
			</Card>

			{isMenuOpen && (
				<TemplateCardMenu menuRef={menuRef} menuPosition={menuPosition} menuItems={menuItems} />
			)}
		</>
	)
})

TemplateCard.displayName = 'TemplateCard'

interface TemplateCardMenuProps {
	menuRef: React.RefObject<HTMLDivElement | null>
	menuPosition: { x: number; y: number }
	menuItems: Array<{ label: string; onClick: () => void }>
}

function TemplateCardMenu({ menuRef, menuPosition, menuItems }: TemplateCardMenuProps) {
	return ReactDOM.createPortal(
		<div
			ref={menuRef}
			style={{ top: `${menuPosition.y}px`, left: `${menuPosition.x}px` }}
			className='ring-opacity-5 absolute z-50 w-48 rounded-md bg-white py-1 shadow-lg ring-1 ring-black'
		>
			{menuItems.map(item => (
				<button
					key={item.label}
					onClick={item.onClick}
					className='block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100'
				>
					{item.label}
				</button>
			))}
		</div>,
		document.body
	)
}
