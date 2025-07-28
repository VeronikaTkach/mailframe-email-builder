import { IconBackward } from '@consta/icons/IconBackward'
import { IconEdit } from '@consta/icons/IconEdit'
import { IconKebab } from '@consta/icons/IconKebab'
import { Button } from '@consta/uikit/Button'
import { TextField } from '@consta/uikit/TextField'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { ROUTES } from '@/shared/constants'

import { AutosaveIndicator } from '@/entities/EditorTemplate'

interface HeaderProps {
	templateName: string
	onTemplateNameChange: (name: string) => void
	onExport: () => void
}

export const Header: React.FC<HeaderProps> = ({ templateName, onTemplateNameChange, onExport }) => {
	const navigate = useNavigate()
	const [isEditing, setIsEditing] = useState(false)
	const [localName, setLocalName] = useState(templateName)

	const handleNameSubmit = () => {
		if (localName.trim()) {
			onTemplateNameChange(localName)
		}
		setIsEditing(false)
	}

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter') handleNameSubmit()
		if (e.key === 'Escape') {
			setLocalName(templateName)
			setIsEditing(false)
		}
	}

	return (
		<header className='flex w-full items-center justify-between border-b border-gray-200 bg-white px-8 py-5 shadow-sm'>
			{/* Левая часть */}
			<div className='flex min-w-0 items-center gap-13'>
				<Button
					view='secondary'
					iconLeft={IconBackward}
					size='s'
					className='rounded-full border border-gray-200'
					style={{
						boxShadow: '0px 2px 8px 0px rgba(0,32,51,0.16)',
						border: '1px solid #E5E6EB',
						width: '40px',
						height: '40px'
					}}
					onClick={() => navigate(ROUTES.TEMPLATES)}
				/>
				{isEditing ? (
					<TextField
						value={localName}
						onChange={v => setLocalName(v || '')}
						onBlur={handleNameSubmit}
						onKeyDown={handleKeyDown}
						size='s'
						autoFocus
						className='min-w-[228px] text-xl font-medium'
					/>
				) : (
					<div className='flex min-w-0 items-center gap-2'>
						<h2
							className='text-inter min-w-[228px] overflow-hidden text-[24px] font-bold whitespace-nowrap'
							onClick={() => setIsEditing(true)}
							style={{ cursor: 'pointer' }}
						>
							{templateName}
						</h2>
						<IconEdit
							size='s'
							className='cursor-pointer text-gray-500 hover:text-blue-600'
							onClick={() => setIsEditing(true)}
						/>
					</div>
				)}
			</div>

			{/* Правая часть */}
			<div className='flex items-center gap-3'>
				{/* <div className='mx-6 text-[14px] whitespace-nowrap text-gray-400 select-none'>
					Изменения сохранены
				</div> */}
				<AutosaveIndicator />
				<Button
					view='clear'
					iconLeft={IconKebab}
					size='m'
					className='rounded-full'
					style={{ color: '#0078D2' }}
				/>
				<Button view='primary' size='m' label='Создать рассылку' onClick={onExport} />
			</div>
		</header>
	)
}
