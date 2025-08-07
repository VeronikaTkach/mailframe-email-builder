import { IconDocExport } from '@consta/icons/IconDocExport'
import { IconDownload } from '@consta/icons/IconDownload'
import { IconEdit } from '@consta/icons/IconEdit'
import { IconExit } from '@consta/icons/IconExit'
import { IconMail } from '@consta/icons/IconMail'
import { IconSelect } from '@consta/icons/IconSelect'
import { IconSelectOpen } from '@consta/icons/IconSelectOpen'
import { Button } from '@consta/uikit/Button'
import { ContextMenu } from '@consta/uikit/ContextMenu'
import React, { useRef, useState } from 'react'

const menuItems = [
	{
		label: 'Тестовое письмо',
		leftIcon: IconMail,
		onClick: () => {
			console.log('Отправить тестовое письмо')
		}
	},
	{
		label: 'Скачать шаблон',
		leftIcon: IconDownload,
		onClick: () => {
			console.log('Скачать шаблон')
		}
	},
	{
		label: 'Переименовать шаблон',
		leftIcon: IconEdit,
		onClick: () => {
			console.log('Переименовать шаблон')
		}
	},
	{
		label: 'Создать копию',
		leftIcon: IconDocExport,
		onClick: () => {
			console.log('Сделать копию шаблона')
		}
	},
	{
		label: 'Удалить и выйти',
		leftIcon: IconExit,
		onClick: () => {
			console.log('Удалить и выйти')
		}
	}
]

export const ActionsMenu = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const menuAnchorRef = useRef<HTMLButtonElement>(null)

	const handleMenuClick = (e: React.MouseEvent) => {
		e.stopPropagation()
		setIsMenuOpen(!isMenuOpen)
	}

	const handleItemClick = (item: (typeof menuItems)[number]) => {
		item.onClick()
		setIsMenuOpen(false)
	}

	return (
		<div>
			<Button
				ref={menuAnchorRef}
				onClick={handleMenuClick}
				label='Меню шаблона'
				iconRight={isMenuOpen ? IconSelectOpen : IconSelect}
				view='primary'
			/>
			<ContextMenu
				isOpen={isMenuOpen}
				items={menuItems}
				getItemLabel={item => item.label}
				getItemLeftIcon={item => item.leftIcon}
				onItemClick={handleItemClick}
				anchorRef={menuAnchorRef as React.RefObject<HTMLElement>}
				onClickOutside={() => setIsMenuOpen(false)}
				direction='downStartRight'
				offset='xs'
			/>
		</div>
	)
}
