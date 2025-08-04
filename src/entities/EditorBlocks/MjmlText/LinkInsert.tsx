import { Button } from '@consta/uikit/Button'
import { TextField } from '@consta/uikit/TextField'
import React, { useEffect, useState } from 'react'

interface LinkInsertProps {
	onTextUpdate?: (html: string) => void
}

export const LinkInsert: React.FC<LinkInsertProps> = ({ onTextUpdate }) => {
	const [url, setUrl] = useState('')
	const [range, setRange] = useState<Range | null>(null)

	// При выделении текста сохраняем range
	useEffect(() => {
		const handler = () => {
			const sel = window.getSelection()
			if (
				sel &&
				sel.rangeCount > 0 &&
				!sel.isCollapsed &&
				sel.anchorNode &&
				(sel.anchorNode as HTMLElement).parentElement?.closest('[data-editable]')
			) {
				// Сохраняем копию range (cloneRange)
				setRange(sel.getRangeAt(0).cloneRange())
			}
		}
		document.addEventListener('selectionchange', handler)
		return () => document.removeEventListener('selectionchange', handler)
	}, [])

	// Вставка ссылки по сохранённому range
	const handleInsert = () => {
		if (range && url) {
			// Восстанавливаем selection в контенте
			const sel = window.getSelection()
			sel?.removeAllRanges()
			sel?.addRange(range)

			const selectedText = sel?.toString() || ''
			if (selectedText) {
				const a = document.createElement('a')
				a.href = url
				a.textContent = selectedText
				range.deleteContents()
				range.insertNode(a)

				// Обновляем html родительского data-editable
				const editable = (range.commonAncestorContainer as HTMLElement).closest('[data-editable]')
				if (editable && onTextUpdate) {
					onTextUpdate((editable as HTMLElement).innerHTML)
				}
				setUrl('')
				setRange(null)
			}
		}
	}

	return (
		<div className='consta-gray-placeholder mb-2 flex items-center gap-2'>
			<TextField
				value={url}
				size='s'
				view='default'
				placeholder='Вставьте ссылку'
				className='w-full'
				onChange={(val: string | null) => setUrl(val ?? '')}
			/>
			<Button size='s' label='ОК' view='primary' disabled={!url || !range} onClick={handleInsert} />
		</div>
	)
}
