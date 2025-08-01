import { Button } from '@consta/uikit/Button'
import { Modal } from '@consta/uikit/Modal'
import { Tag } from '@consta/uikit/Tag'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import React from 'react'

import type { Module } from '../../model/types'
import { useEditModuleModal } from '../../model/useEditModuleModal'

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
		<Modal
			isOpen={isOpen}
			hasOverlay
			onClickOutside={onClose}
			onEsc={onClose}
			className='!w-[400px]'
		>
			<div className='flex flex-col p-4'>
				<Text as='p' size='l' view='primary' className='mb-4'>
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
						<TextField
							size='xs'
							value={newTag}
							onChange={value => setNewTag(value || '')}
							onBlur={handleAddNewTag}
							onKeyPress={e => {
								if ((e as React.KeyboardEvent).key === 'Enter') {
									handleAddNewTag()
								}
							}}
							autoFocus
							className='w-24'
						/>
					) : (
						<Tag mode='button' onClick={() => setIsAddingTag(true)} label='+' />
					)}
				</div>
				<div className='flex justify-end gap-x-2'>
					<Button label='Отмена' view='ghost' onClick={onClose} />
					<Button label='Сохранить' view='primary' onClick={handleSave} />
				</div>
			</div>
		</Modal>
	)
}
