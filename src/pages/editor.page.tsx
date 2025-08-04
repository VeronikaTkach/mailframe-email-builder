import { useEffect } from 'react'
import { useLoaderData } from 'react-router-dom'

import {
	EditorTemplateProvider,
	type TemplateDetailDto,
	useEditorTemplateStore
} from '@/entities/EditorTemplate'
import { type GetBlocksResponseDto, ReusableBlocksProvider } from '@/entities/ReusableBlocks'
import { type GetTagsResponseDto, TagsStoreProvider } from '@/entities/Tags'
import EmailEditor from '@/widgets/EmailEditor'

interface LoaderData {
	template: TemplateDetailDto
	blocks: GetBlocksResponseDto
	tags: GetTagsResponseDto
}

export const EditorPage = () => {
	const { template, blocks, tags } = useLoaderData() as LoaderData

	return (
		<EditorTemplateProvider value={template}>
			<ReusableBlocksProvider value={blocks}>
				<TagsStoreProvider value={tags}>
					<div
						style={{
							display: 'flex',
							flexDirection: 'column',
							height: '100vh',
							overflow: 'hidden',
							background: '#282c34'
						}}
					>
						<BeforeUnloadHandler />
						<CleanupHandler />
						<EmailEditor />
					</div>
				</TagsStoreProvider>
			</ReusableBlocksProvider>
		</EditorTemplateProvider>
	)
}

// Компонент для обработки beforeunload
function BeforeUnloadHandler() {
	const { hasUnsavedChanges } = useEditorTemplateStore()

	useEffect(() => {
		const handleBeforeUnload = (e: BeforeUnloadEvent) => {
			if (hasUnsavedChanges) {
				e.preventDefault()
			}
		}
		window.addEventListener('beforeunload', handleBeforeUnload)
		return () => {
			window.removeEventListener('beforeunload', handleBeforeUnload)
		}
	}, [hasUnsavedChanges])

	return null
}

// Компонент для очистки ресурсов
function CleanupHandler() {
	const { cleanup } = useEditorTemplateStore()

	useEffect(() => {
		return () => {
			if (cleanup) cleanup()
		}
	}, [cleanup])

	return null
}
