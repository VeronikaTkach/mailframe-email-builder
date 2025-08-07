import { IconDocExport } from '@consta/icons/IconDocExport'
import { IconDownload } from '@consta/icons/IconDownload'
import { IconEdit } from '@consta/icons/IconEdit'
import { IconExit } from '@consta/icons/IconExit'
import { IconMail } from '@consta/icons/IconMail'

export const menuItems = [
	{
		id: 'sendTestEmail',
		label: 'Тестовое письмо',
		leftIcon: IconMail
	},
	{
		id: 'export',
		label: 'Скачать шаблон',
		leftIcon: IconDownload
	},
	{
		id: 'rename',
		label: 'Переименовать шаблон',
		leftIcon: IconEdit
	},
	{
		id: 'copy',
		label: 'Создать копию',
		leftIcon: IconDocExport
	},
	{
		id: 'delete',
		label: 'Удалить и выйти',
		leftIcon: IconExit
	}
] as const
