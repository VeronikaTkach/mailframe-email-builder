import { useEffect } from 'react'
import { useLoaderData } from 'react-router-dom'

import {
	EditorTemplateProvider,
	type TemplateDetailDto,
	useEditorTemplateStore
} from '@/entities/EditorTemplate'
import EmailEditor from '@/widgets/EmailEditor'

interface LoaderData {
	template: TemplateDetailDto
}

export const EditorPage = () => {
	const { template } = useLoaderData() as LoaderData

	return (
		<EditorTemplateProvider value={template}>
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
				e.returnValue = ''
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
