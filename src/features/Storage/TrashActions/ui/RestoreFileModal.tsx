import { Button } from '@consta/uikit/Button'
import { Modal } from '@consta/uikit/Modal'
import { Select } from '@consta/uikit/Select'
import { Text } from '@consta/uikit/Text'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'

import { useStorageStore } from '@/entities/Storage'

interface RestoreFileModalProps {
	isOpen: boolean
	fileId: string
	fileName: string
	onClose: () => void
}

interface FolderOption {
	value: string | null
	label: string
}

export const RestoreFileModal = ({ isOpen, fileId, fileName, onClose }: RestoreFileModalProps) => {
	const { folderTree, restoreFile, fetchFolderTree } = useStorageStore()
	const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null)
	const [isLoading, setIsLoading] = useState(false)

	// Создаем опции для выбора папки
	const folderOptions: FolderOption[] = [
		{ value: null, label: 'Корневая папка' },
		...folderTree.map(folder => ({
			value: folder.id,
			label: folder.name
		}))
	]

	useEffect(() => {
		if (isOpen) {
			fetchFolderTree()
		}
	}, [isOpen, fetchFolderTree])

	const handleRestore = async () => {
		setIsLoading(true)
		try {
			const result = await restoreFile(fileId, { folderId: selectedFolderId })
			if (result.success) {
				toast.success(`Файл "${fileName}" восстановлен`)
				onClose()
			} else {
				toast.error(result.error || 'Ошибка при восстановлении файла')
			}
		} catch {
			toast.error('Произошла ошибка при восстановлении файла')
		} finally {
			setIsLoading(false)
		}
	}

	const handleClose = () => {
		setSelectedFolderId(null)
		onClose()
	}

	return (
		<Modal isOpen={isOpen} hasOverlay onClickOutside={handleClose} className='max-w-md'>
			<div className='p-6'>
				<Text size='l' weight='semibold' className='mb-4'>
					Восстановить файл
				</Text>

				<Text size='s' view='secondary' className='mb-4'>
					Файл "{fileName}" будет восстановлен в выбранную папку
				</Text>

				<div className='mb-6'>
					<Text size='s' weight='medium' className='mb-2'>
						Выберите папку для восстановления:
					</Text>
					<Select
						items={folderOptions}
						value={folderOptions.find(option => option.value === selectedFolderId)}
						onChange={value => setSelectedFolderId(value?.value ?? null)}
						getItemLabel={item => item.label}
						getItemKey={item => item.value ?? 'root'}
						placeholder='Выберите папку'
						size='s'
					/>
				</div>

				<div className='flex justify-end gap-3'>
					<Button label='Отмена' view='clear' size='s' onClick={handleClose} disabled={isLoading} />
					<Button
						label='Восстановить'
						view='primary'
						size='s'
						onClick={handleRestore}
						loading={isLoading}
					/>
				</div>
			</div>
		</Modal>
	)
}
