import { Checkbox } from '@consta/uikit/Checkbox'
import { Text as CUIText } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import React, { useEffect, useState } from 'react'

interface LinkInsertProps {
	text?: string // текущий текст блока (markdown)
	onTextUpdate?: (text: string) => void
}

function parseMarkdownLink(md?: string) {
	if (!md) return null
	const match = md.match(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)(?:\{([^}]+)\})?/)
	if (!match) return null
	const text = match[1] || ''
	const url = match[2] || ''
	const attr = match[3] || ''
	const underline = /underline/.test(attr)
	return { text, url, underline }
}

function buildMarkdownLink({
	text,
	url,
	underline
}: {
	text: string
	url: string
	underline: boolean
}) {
	const attr: string[] = []
	if (underline) attr.push('underline')
	return attr.length ? `[${text}](${url}){${attr.join(' ')}}` : `[${text}](${url})`
}

export const LinkInsert: React.FC<LinkInsertProps> = ({ text = '', onTextUpdate }) => {
	const parsed = parseMarkdownLink(text)
	const [open, setOpen] = useState(!!parsed)
	const [url, setUrl] = useState(parsed?.url ?? '')
	const [underline, setUnderline] = useState(parsed?.underline ?? false)

	useEffect(() => {
		const parsed = parseMarkdownLink(text)
		setOpen(!!parsed)
		setUrl(parsed?.url ?? '')
		setUnderline(parsed?.underline ?? false)
	}, [text])

	useEffect(() => {
		if (!onTextUpdate || !open) return
		if (url) {
			onTextUpdate(buildMarkdownLink({ text: parsed?.text || text, url, underline }))
		}
	}, [url, underline, open]) // eslint-disable-line

	const handleToggle = (checked: boolean) => {
		setOpen(checked)
		if (!checked && onTextUpdate) {
			onTextUpdate(parsed?.text || text)
		}
	}

	return (
		<div className='space-y-2'>
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='text-gray-500'>
					Ссылка
				</CUIText>
				<Checkbox
					checked={open}
					onChange={e => handleToggle(e.target.checked)}
					label='Добавить ссылку'
					size='s'
				/>
			</div>
			{open && (
				<div className='space-y-2 pt-2'>
					<TextField
						label='URL'
						value={url}
						size='s'
						onChange={v => setUrl(v ?? '')}
						placeholder='https://example.com'
						className='w-full text-gray-500'
					/>
					{/* <div>
						<CUIText size='s' weight='light' className='mb-1 text-gray-500'>
							Параметры ссылки
						</CUIText>
						<div className='flex items-center gap-2 rounded-lg bg-[#F3F5F7] px-3 py-2'>
							<Checkbox
								checked={underline}
								onChange={e => setUnderline(e.target.checked)}
								label='Подчеркнуть'
								size='s'
							/>
						</div>
					</div> */}
				</div>
			)}
		</div>
	)
}
