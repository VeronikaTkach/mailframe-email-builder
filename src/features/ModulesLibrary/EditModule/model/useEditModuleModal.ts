import { useCallback, useEffect, useMemo, useState } from 'react'

import type { Module } from '../../model/types'

import { useReusableBlocksStore } from '@/entities/ReusableBlocks'
import { useTagsStore } from '@/entities/Tags'

interface UseEditModuleModal {
	module: Module
	onClose: () => void
}

export const useEditModuleModal = ({ module, onClose }: UseEditModuleModal) => {
	const { editBlock } = useReusableBlocksStore()
	const { tags: allTags, addTag, fetchTags: fetchTagsStore } = useTagsStore()

	const [editableName, setEditableName] = useState(module.name)
	const [editableTags, setEditableTags] = useState<string[]>([])
	const [newTag, setNewTag] = useState('')
	const [isAddingTag, setIsAddingTag] = useState(false)

	useEffect(() => {
		setEditableName(module.name)
		const moduleTagIds = (module.tags || [])
			.map(tagIdentifier => {
				const tag = allTags.find(t => t.slug === tagIdentifier || t.id === tagIdentifier)
				return tag ? tag.id : null
			})
			.filter((tagId): tagId is string => tagId !== null)

		setEditableTags(moduleTagIds)
	}, [module.name, module.tags, allTags])

	const handleSave = useCallback(async () => {
		onClose()
		await editBlock(module.id, { name: editableName, tags: editableTags })
		await fetchTagsStore()
	}, [editBlock, module.id, editableName, editableTags, fetchTagsStore, onClose])

	const handleToggleTag = useCallback((tagId: string) => {
		setEditableTags(prev =>
			prev.includes(tagId) ? prev.filter(id => id !== tagId) : [...prev, tagId]
		)
	}, [])

	const handleAddNewTag = useCallback(async () => {
		if (newTag.trim()) {
			const createdTag = await addTag({ name: newTag.trim() })
			if (createdTag) {
				setEditableTags(prev => [...prev, createdTag.id])
			}
			setNewTag('')
			setIsAddingTag(false)
		}
	}, [addTag, newTag])

	const usedTags = useMemo(
		() => allTags.filter(tag => editableTags.includes(tag.id)),
		[allTags, editableTags]
	)

	const unusedTags = useMemo(
		() => allTags.filter(tag => !editableTags.includes(tag.id)),
		[allTags, editableTags]
	)

	return {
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
	}
}
