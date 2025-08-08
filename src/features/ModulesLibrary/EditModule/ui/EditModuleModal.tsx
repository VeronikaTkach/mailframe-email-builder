import { Button } from '@consta/uikit/Button'
import { Layout } from '@consta/uikit/Layout'
import { Modal } from '@consta/uikit/Modal'
import { Tag } from '@consta/uikit/Tag'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import React from 'react'

import type { Module } from '../../model/types'
import { useEditModuleModal } from '../model/useEditModuleModal'

import type { TagResponseDto } from '@/entities/Tags'

interface EditModuleModalProps {
	isOpen: boolean
	module: Module
	onClose: () => void
}

export const EditModuleModal: React.FC<EditModuleModalProps> = ({ isOpen, module, onClose }) => {
	const {
		editableName,
		newTag,
		isAddingTag,
		usedTags,
		unusedTags,
		setEditableName,
		setNewTag,
		setIsAddingTag,
		handleSave,
		handleToggleTag,
		handleAddNewTag
	} = useEditModuleModal({ module, onClose })

	return (
		<Modal isOpen={isOpen} hasOverlay onClickOutside={onClose} onEsc={onClose}>
			<Layout direction='column' className='p-6' style={{ width: '400px' }}>
				<Text size='xl' weight='bold' className='mb-4'>
					Редактировать модуль
				</Text>
				<TextField
					label='Название'
					value={editableName}
					onChange={value => setEditableName(value || '')}
					className='mb-4'
				/>
				<Text as='p' size='s' view='secondary' className='mb-2'>
					Теги модуля:
				</Text>
				<div className='mb-4 flex flex-wrap gap-1'>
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
				<div className='mb-4 flex flex-wrap gap-1'>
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
				<Layout direction='row' className='justify-end gap-2'>
					<Button label='Отмена' view='ghost' onClick={onClose} />
					<Button label='Сохранить' view='primary' onClick={handleSave} />
				</Layout>
			</Layout>
		</Modal>
	)
}
