import { Switch } from '@consta/uikit/Switch'
import { Text } from '@consta/uikit/Text'
import { type Node, type NodeId, useEditor } from '@craftjs/core'
import React, { useEffect, useState } from 'react'

import { useFileUpload } from '@/shared/lib/UploadFile'
import type { SelectedFileData } from '@/shared/types'
import { PaddingsControl, StepperField } from '@/shared/ui'
import { ImagePreviewWithActions } from '@/shared/ui/ImagePreviewWithActions'
import { ImageUpload } from '@/shared/ui/ImageUpload'

const MIN_WIDTH = 320
const MAX_WIDTH = 600

type Padding = { top: number; right: number; bottom: number; left: number }

interface ContainerProps {
	background?: string
	hasBgImage?: boolean
	bgImage?: File | null
	bgImageUrl?: string | null
	emailWidth?: number
	padding?: Padding
}

interface CanvasSettingsPanelProps {
	startFileSelection?: (callback: (file: SelectedFileData) => void) => void
}

function isValidHex(str: string) {
	return /^#[0-9a-fA-F]{6}$/.test(str)
}

export const CanvasSettingsPanel: React.FC<CanvasSettingsPanelProps> = ({ startFileSelection }) => {
	const { rootNode } = useEditor(state => {
		const entry = Object.entries(state.nodes).find(
			([, node]) => (node as Node).data?.name === 'Container' && !(node as Node).data?.parent
		)
		return { rootNode: entry ? (entry[1] as Node) : undefined }
	})

	const [bgInput, setBgInput] = useState('#FFFFFF')
	const [widthInput, setWidthInput] = useState('600')
	const [showImageUpload, setShowImageUpload] = useState(false)
	const { upload, isLoading } = useFileUpload()

	const { actions } = useEditor()
	const props: ContainerProps = rootNode?.data?.props || {}
	const background = props.background || '#FFFFFF'
	const hasBgImage = props.hasBgImage || false
	const bgImage = props.bgImage || null
	const bgImageUrl = props.bgImageUrl || null
	const emailWidth = props.emailWidth || 600
	const padding: Padding = props.padding || { top: 0, right: 0, bottom: 0, left: 0 }

	useEffect(() => setWidthInput(String(emailWidth)), [emailWidth])
	useEffect(() => setBgInput(background), [background])

	const updateProps = (partial: Partial<ContainerProps>) => {
		if (!rootNode?.id) return
		actions.setProp(rootNode.id as NodeId, (props: ContainerProps) => {
			Object.assign(props, partial)
		})
	}

	const handleSetBackground = (value: string) => updateProps({ background: value })

	const handleWidthInput = (n: number) => {
		const value = Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, n))
		updateProps({ emailWidth: value })
	}
	const handleWidthInputRaw = (v: string | number) => setWidthInput(String(v))
	const handleWidthBlur = () => {
		const n = parseInt(widthInput, 10)
		if (!isNaN(n) && n >= MIN_WIDTH && n <= MAX_WIDTH) {
			updateProps({ emailWidth: n })
		} else {
			setWidthInput(String(emailWidth))
		}
	}
	const handleWidthInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') handleWidthBlur()
	}

	const handleSetPadding = (next: {
		paddingTop: string
		paddingRight: string
		paddingBottom: string
		paddingLeft: string
	}) => {
		updateProps({
			padding: {
				top: parseInt(next.paddingTop) || 0,
				right: parseInt(next.paddingRight) || 0,
				bottom: parseInt(next.paddingBottom) || 0,
				left: parseInt(next.paddingLeft) || 0
			}
		})
	}

	const handleSetHasBgImage = (checked: boolean) => {
		if (checked) updateProps({ hasBgImage: true })
		else updateProps({ hasBgImage: false, bgImage: null, bgImageUrl: null })
	}

	const handleBgImageChange = async (file: File) => {
		const uploadedFile = await upload(file)
		if (uploadedFile) {
			updateProps({
				bgImageUrl: uploadedFile.url,
				hasBgImage: true,
				bgImage: null
			})
			setShowImageUpload(false)
		}
	}

	const handleSelectFromLibrary = () => {
		if (startFileSelection) {
			startFileSelection(file => {
				updateProps({
					bgImageUrl: file.url,
					hasBgImage: true,
					bgImage: null
				})
				setShowImageUpload(false)
			})
		}
	}

	const handleResetBgImage = () => {
		updateProps({ hasBgImage: false, bgImage: null, bgImageUrl: null })
		setShowImageUpload(false)
	}

	const formatFileSize = (bytes: number) => {
		if (bytes < 1024) return bytes + ' B'
		else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB'
		else return (bytes / 1048576).toFixed(1) + ' MB'
	}

	if (!rootNode) return <div>Canvas не найден</div>

	return (
		<div className='flex flex-col gap-6'>
			{/* Цвет фона */}
			<div>
				<div className='flex items-center justify-between'>
					<Text size='s' view='primary' weight='light'>
						Цвет фона
					</Text>
					<div className='flex items-center gap-2 rounded-lg bg-[#F3F5F7] px-3 py-2'>
						<input
							type='color'
							value={isValidHex(bgInput) ? bgInput : '#ffffff'}
							onChange={e => {
								handleSetBackground(e.target.value)
								setBgInput(e.target.value)
							}}
							className='h-6 w-6 rounded border-none bg-transparent p-0'
						/>
						<input
							type='text'
							value={bgInput}
							onChange={e => setBgInput(e.target.value)}
							onBlur={() => {
								if (isValidHex(bgInput)) handleSetBackground(bgInput)
								else setBgInput(background)
							}}
							className='w-20 border-none bg-transparent text-sm font-medium text-[#23272F] focus:outline-none'
							maxLength={7}
						/>
					</div>
				</div>
			</div>

			{/* Фоновое изображение */}
			<div>
				<div className='flex items-center justify-between'>
					<Text size='s' view='primary' weight='light'>
						Фоновое изображение
					</Text>
					<Switch
						checked={hasBgImage}
						onChange={e => {
							handleSetHasBgImage(e.target.checked)
							if (e.target.checked) {
								if (!bgImage && !bgImageUrl) setShowImageUpload(true)
							} else {
								setShowImageUpload(false)
							}
						}}
						size='m'
						view='primary'
					/>
				</div>

				{hasBgImage && (bgImageUrl || bgImage) && !showImageUpload ? (
					<div className='mt-3'>
						<ImagePreviewWithActions
							src={bgImageUrl || (bgImage instanceof File ? URL.createObjectURL(bgImage) : '')}
							alt='Фоновое изображение'
							onReplace={() => setShowImageUpload(true)}
							onDelete={handleResetBgImage}
							fileDetails={bgImage ? { name: bgImage.name, size: bgImage.size } : undefined}
							formatFileSize={formatFileSize}
						/>
					</div>
				) : hasBgImage && showImageUpload ? (
					<div className='mt-3'>
						<ImageUpload
							onFileSelect={handleBgImageChange}
							onLibrarySelect={handleSelectFromLibrary}
							isLoading={isLoading}
						/>
					</div>
				) : null}
			</div>

			{/* Ширина письма */}
			<div>
				<Text size='s' view='primary' weight='light' className='mb-1'>
					Ширина письма
				</Text>
				<StepperField
					value={widthInput}
					min={MIN_WIDTH}
					max={MAX_WIDTH}
					step={10}
					onChange={handleWidthInput}
					onChangeRaw={handleWidthInputRaw}
					onBlur={handleWidthBlur}
					onKeyDown={handleWidthInputKeyDown}
					className='w-24'
				/>
				<div className='mt-1 text-xs text-gray-400'>
					от {MIN_WIDTH} до {MAX_WIDTH}
				</div>
			</div>

			{/* Внутренние отступы */}
			<PaddingsControl
				value={{
					paddingTop: String(padding.top) + 'px',
					paddingRight: String(padding.right) + 'px',
					paddingBottom: String(padding.bottom) + 'px',
					paddingLeft: String(padding.left) + 'px'
				}}
				onChange={handleSetPadding}
			/>
		</div>
	)
}
