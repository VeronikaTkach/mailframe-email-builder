import { Button } from '@consta/uikit/Button'
import { Layout } from '@consta/uikit/Layout'
import { Modal } from '@consta/uikit/Modal'
import { Tag } from '@consta/uikit/Tag'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import React from 'react'

import { useSaveModuleModal } from '../model/useSaveModuleModal'

import type { TagResponseDto } from '@/entities/Tags'

interface SaveModuleModalProps {
	isOpen: boolean
	nodeId: string | null
	onClose: () => void
}

export const SaveModuleModal: React.FC<SaveModuleModalProps> = ({ isOpen, nodeId, onClose }) => {
	const {
		name,
		saving,
		error,
		newTag,
		isAddingTag,
		usedTags,
		unusedTags,
		setName,
		setNewTag,
		setIsAddingTag,
		handleSave,
		handleToggleTag,
		handleAddNewTag
	} = useSaveModuleModal({ isOpen, nodeId, onClose })
	return (
		<Modal isOpen={isOpen} hasOverlay onClickOutside={onClose} onEsc={onClose}>
			<Layout direction='column' className='p-6' style={{ width: '400px' }}>
				<Text size='xl' weight='bold' className='mb-4'>
					Сохранить модуль
				</Text>
				<TextField
					label='Название'
					value={name}
					onChange={value => setName(value || '')}
					className='mb-4'
					required
					placeholder='Введите название модуля'
				/>
				<Text as='p' size='s' view='secondary' className='mb-2'>
					Теги модуля:
				</Text>
				<div className='mb-4 flex min-h-[28px] flex-wrap gap-1'>
					{usedTags.map((tag: TagResponseDto) => (
						<Tag
							key={tag.id}
							mode='cancel'
							onCancel={() => handleToggleTag(tag.id)}
							label={tag.name}
						/>
					))}
				</div>
				<Text as='p' size='s' view='secondary' className='mb-2'>
					Добавить теги:
				</Text>
				<div className='mb-4 flex min-h-[28px] flex-wrap gap-1'>
					{unusedTags.map((tag: TagResponseDto) => (
						<Tag
							key={tag.id}
							mode='check'
							onChange={() => handleToggleTag(tag.id)}
							label={tag.name}
							checked={false}
						/>
					))}
					{isAddingTag ? (
						<div className='flex items-center gap-1'>
							<TextField
								size='xs'
								value={newTag}
								onChange={value => setNewTag(value || '')}
								onKeyPress={e => {
									if ((e as React.KeyboardEvent).key === 'Enter') {
										handleAddNewTag()
									}
								}}
								autoFocus
								className='w-32'
								placeholder='Новый тег'
							/>
							<Button
								size='xs'
								view='ghost'
								label='Добавить'
								onClick={handleAddNewTag}
								disabled={!newTag.trim()}
							/>
							<Button size='xs' view='ghost' label='Отмена' onClick={() => setIsAddingTag(false)} />
						</div>
					) : (
						<Tag mode='button' onClick={() => setIsAddingTag(true)} label='+' />
					)}
				</div>

				{error && (
					<div className='mb-4 rounded-md border border-red-400 bg-red-50 p-2 text-sm text-red-800'>
						<Text view='alert'>{error}</Text>
					</div>
				)}

				<Layout direction='row' className='justify-end gap-2'>
					<Button label='Отмена' view='ghost' onClick={onClose} disabled={saving} />
					<Button
						label='Сохранить'
						view='primary'
						onClick={handleSave}
						loading={saving}
						disabled={!name.trim() || saving}
					/>
				</Layout>
			</Layout>
		</Modal>
	)
}
