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
	const color = attr.match(/color="([^"]+)"/)?.[1] || '#0072E6'
	const underline = /underline/.test(attr)
	return { text, url, color, underline }
}

function buildMarkdownLink({
	text,
	url,
	color,
	underline
}: {
	text: string
	url: string
	color: string
	underline: boolean
}) {
	const attr: string[] = []
	if (color && color !== '#0072E6') attr.push(`color="${color}"`)
	if (underline) attr.push('underline')
	return attr.length ? `[${text}](${url}){${attr.join(' ')}}` : `[${text}](${url})`
}

export const LinkInsert: React.FC<LinkInsertProps> = ({ text = '', onTextUpdate }) => {
	const parsed = parseMarkdownLink(text)
	const [open, setOpen] = useState(!!parsed)
	const [linkText, setLinkText] = useState(parsed?.text ?? '')
	const [url, setUrl] = useState(parsed?.url ?? '')
	const [linkColor, setLinkColor] = useState(parsed?.color ?? '#0072E6')
	const [underline, setUnderline] = useState(parsed?.underline ?? false)

	useEffect(() => {
		const parsed = parseMarkdownLink(text)
		setOpen(!!parsed)
		setLinkText(parsed?.text ?? '')
		setUrl(parsed?.url ?? '')
		setLinkColor(parsed?.color ?? '#0072E6')
		setUnderline(parsed?.underline ?? false)
	}, [text])

	useEffect(() => {
		if (!onTextUpdate || !open) return
		if (linkText && url) {
			onTextUpdate(buildMarkdownLink({ text: linkText, url, color: linkColor, underline }))
		}
	}, [linkText, url, linkColor, underline, open]) // eslint-disable-line

	const handleToggle = (checked: boolean) => {
		setOpen(checked)
		if (!checked && onTextUpdate) {
			onTextUpdate(linkText)
		}
	}

	return (
		<div className='space-y-2'>
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='text-gray-500'>
					URL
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
						label='Текст'
						value={linkText}
						size='s'
						onChange={v => setLinkText(v ?? '')}
						placeholder='Текст для ссылки'
						className='w-full text-gray-500'
					/>
					<TextField
						label='Ссылка'
						value={url}
						size='s'
						onChange={v => setUrl(v ?? '')}
						placeholder='https://example.com'
						className='w-full text-gray-500'
					/>
					<div>
						<CUIText size='s' weight='light' className='mb-1 text-gray-500'>
							Параметры ссылки
						</CUIText>
						<div className='flex items-center gap-2 rounded-lg bg-[#F3F5F7] px-3 py-2'>
							<input
								type='color'
								value={linkColor}
								onChange={e => setLinkColor(e.target.value)}
								className='h-6 w-6 rounded border-none bg-transparent p-0'
							/>
							<input
								type='text'
								readOnly
								value={linkColor}
								className='w-17.5 border-none bg-transparent text-sm font-light text-[#23272F] focus:outline-none'
							/>
							<Checkbox
								checked={underline}
								onChange={e => setUnderline(e.target.checked)}
								label='Подчеркнуть'
								size='s'
								className='ml-3'
							/>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}
