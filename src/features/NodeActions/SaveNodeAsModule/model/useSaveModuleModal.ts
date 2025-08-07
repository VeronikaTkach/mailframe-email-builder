import { useEditor } from '@craftjs/core'
import { useCallback, useEffect, useMemo, useState } from 'react'

import { extractBlockWithChildren } from '@/shared/lib/blockExtractor'
import { convertNodesToHtml } from '@/shared/lib/convertNodesToHtml'

import { type CreateBlockDto, useReusableBlocksStore } from '@/entities/ReusableBlocks'
import { type TagResponseDto, useTagsStore } from '@/entities/Tags'

interface UseSaveModuleModalProps {
	isOpen: boolean
	nodeId: string | null
	onClose: () => void
}

export const useSaveModuleModal = ({ isOpen, nodeId, onClose }: UseSaveModuleModalProps) => {
	const { addBlock } = useReusableBlocksStore()
	const { tags, fetchTags, addTag } = useTagsStore()

	const { query } = useEditor()

	const [name, setName] = useState('')
	const [selectedTagIds, setSelectedTagIds] = useState<Set<string>>(new Set())
	const [newTag, setNewTag] = useState('')
	const [isAddingTag, setIsAddingTag] = useState(false)
	const [saving, setSaving] = useState(false)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		if (isOpen) {
			fetchTags()
		}
	}, [isOpen, fetchTags])

	useEffect(() => {
		if (!isOpen) {
			setName('')
			setSelectedTagIds(new Set())
			setNewTag('')
			setIsAddingTag(false)
			setError(null)
			setSaving(false)
		}
	}, [isOpen])

	const blockData = useMemo(() => {
		if (!isOpen || !nodeId) return null
		try {
			const allNodes = query.getSerializedNodes()
			const nodes = extractBlockWithChildren(nodeId, allNodes)
			const html = convertNodesToHtml(nodes)
			return { nodes, html }
		} catch (err) {
			console.error('Error extracting block data:', err)
			setError('Не удалось получить данные блока.')
			return null
		}
	}, [isOpen, nodeId, query])

	const usedTags = useMemo(() => {
		return tags.filter((tag: TagResponseDto) => selectedTagIds.has(tag.id))
	}, [tags, selectedTagIds])

	const unusedTags = useMemo(() => {
		return tags.filter((tag: TagResponseDto) => !selectedTagIds.has(tag.id))
	}, [tags, selectedTagIds])

	const handleToggleTag = useCallback((tagId: string) => {
		setSelectedTagIds(prev => {
			const newSet = new Set(prev)
			if (newSet.has(tagId)) {
				newSet.delete(tagId)
			} else {
				newSet.add(tagId)
			}
			return newSet
		})
	}, [])

	const handleAddNewTag = useCallback(async () => {
		if (!newTag.trim()) {
			setIsAddingTag(false)
			return
		}
		try {
			const createdTag = await addTag({ name: newTag.trim() })
			if (createdTag) {
				handleToggleTag(createdTag.id)
			}
		} catch (e) {
			console.error('Error creating tag', e)
		} finally {
			setNewTag('')
			setIsAddingTag(false)
		}
	}, [addTag, newTag, handleToggleTag])

	const handleSave = useCallback(async () => {
		if (!name.trim() || !blockData) return

		setSaving(true)
		setError(null)

		try {
			const requestData: CreateBlockDto = {
				name: name.trim(),
				content: blockData.nodes,
				html: blockData.html,
				tags: usedTags.map((tag: TagResponseDto) => tag.id)
			}

			await addBlock(requestData)
			onClose()
		} catch (err) {
			const message = err instanceof Error ? err.message : 'Не удалось сохранить модуль'
			setError(message)
			console.error('Error saving module:', err)
		} finally {
			setSaving(false)
		}
	}, [name, blockData, usedTags, addBlock, onClose])

	return {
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
	}
}
