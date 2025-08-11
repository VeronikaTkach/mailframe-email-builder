import type { IconComponent } from '@consta/icons/Icon'
import { IconAdd } from '@consta/icons/IconAdd'
import { IconAlignBlocksLeft } from '@consta/icons/IconAlignBlocksLeft'
import { IconAlignBlocksRight } from '@consta/icons/IconAlignBlocksRight'
import { Button } from '@consta/uikit/Button'
import { Checkbox } from '@consta/uikit/Checkbox'
import { Text as CUIText } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useNode } from '@craftjs/core'
import {
	DndContext,
	type DragEndEvent,
	PointerSensor,
	closestCenter,
	useSensor,
	useSensors
} from '@dnd-kit/core'
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable'
import * as React from 'react'

import { useFileUpload } from '@/shared/lib/UploadFile'
// опционально (если используете загрузку на сервер)
import type { SelectedFileData } from '@/shared/types'
import {
	AlignButtons,
	type AlignOption,
	ImageUpload,
	PaddingsControl,
	StepperField
} from '@/shared/ui'

// для галереи

import type { MjmlSocialBlockProps, SocialItem } from './MjmlSocialBlock.types'
import { SortableSocialItem } from './SortableSocialItem'
import { IconAlignBlocksMid } from '@/shared'

/** Если хотите принимать колбэк открытия галереи — добавьте тип пропсов настроек */
interface MjmlSocialBlockSettingsProps {
	startFileSelection?: (callback: (file: SelectedFileData) => void) => void
}

const makeItem = (): SocialItem => ({
	id: Math.random().toString(36).slice(2),
	name: 'Social',
	href: '',
	src: '',
	alt: ''
})

const alignOptions: AlignOption[] = [
	{ Icon: IconAlignBlocksLeft as IconComponent, value: 'left' },
	{ Icon: IconAlignBlocksMid as IconComponent, value: 'center' },
	{ Icon: IconAlignBlocksRight as IconComponent, value: 'right' }
]

export const MjmlSocialBlockSettings: React.FC<MjmlSocialBlockSettingsProps> = ({
	startFileSelection
}) => {
	const {
		actions: { setProp },
		items,
		selectedIndex = 0,
		size = 32,
		gap = 10,
		align = 'left',
		paddingTop = '0px',
		paddingRight = '0px',
		paddingBottom = '0px',
		paddingLeft = '0px'
	} = useNode<MjmlSocialBlockProps>(node => ({
		items: node.data.props.items,
		selectedIndex: node.data.props.selectedIndex,
		size: node.data.props.size,
		gap: node.data.props.gap,
		align: node.data.props.align,
		background: node.data.props.background,
		paddingTop: node.data.props.paddingTop,
		paddingRight: node.data.props.paddingRight,
		paddingBottom: node.data.props.paddingBottom,
		paddingLeft: node.data.props.paddingLeft
	}))

	const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

	const safeIndex = Math.min(Math.max(selectedIndex ?? 0, 0), Math.max(items.length - 1, 0))
	const selected = items[safeIndex]

	// загрузка на сервер (если есть бек)
	const { upload, isLoading: isUploadingToServer } = useFileUpload()

	// UI для секции «Иконка»
	const [uploading, setUploading] = React.useState(false)
	const [editIcon, setEditIcon] = React.useState(false)
	const uploadRef = React.useRef<HTMLDivElement>(null)

	// Закрыть выбор по клику вне
	React.useEffect(() => {
		if (!editIcon) return
		const onDown = (e: MouseEvent) => {
			if (uploadRef.current && !uploadRef.current.contains(e.target as Node)) {
				setEditIcon(false)
			}
		}
		document.addEventListener('mousedown', onDown)
		return () => document.removeEventListener('mousedown', onDown)
	}, [editIcon])

	// Смена выбранного элемента — закрыть выбор
	React.useEffect(() => {
		setEditIcon(false)
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [safeIndex, items[safeIndex]?.id])

	const handleAdd = () => {
		setProp((p: MjmlSocialBlockProps) => {
			p.items = [...(p.items || []), makeItem()]
			p.selectedIndex = p.items?.length || 0
		})
	}

	const handleRemoveAt = (idx: number) => {
		setProp((p: MjmlSocialBlockProps) => {
			const list = [...(p.items || [])]
			list.splice(idx, 1)
			p.items = list
			p.selectedIndex = Math.min(idx, Math.max(list.length - 1, 0))
		})
	}

	const handleSelectAt = (idx: number) => {
		setProp((p: MjmlSocialBlockProps) => {
			p.selectedIndex = idx
		})
	}

	const handleDragEnd = (event: DragEndEvent) => {
		const { active, over } = event
		if (!over || active.id === over.id) return

		const oldIndex = items.findIndex(i => i.id === active.id)
		const newIndex = items.findIndex(i => i.id === over.id)
		if (oldIndex === -1 || newIndex === -1) return

		setProp((p: MjmlSocialBlockProps) => {
			p.items = arrayMove(p.items || [], oldIndex, newIndex)

			if (p.selectedIndex === oldIndex) {
				p.selectedIndex = newIndex
			} else if (oldIndex < (p.selectedIndex ?? 0) && newIndex >= (p.selectedIndex ?? 0)) {
				p.selectedIndex = (p.selectedIndex ?? 0) - 1
			} else if (oldIndex > (p.selectedIndex ?? 0) && newIndex <= (p.selectedIndex ?? 0)) {
				p.selectedIndex = (p.selectedIndex ?? 0) + 1
			}
		})
	}

	// File -> dataURL (если не грузим на сервер)
	const fileToDataUrl = (file: File) =>
		new Promise<string>((resolve, reject) => {
			const reader = new FileReader()
			reader.onload = () => resolve(String(reader.result))
			reader.onerror = reject
			reader.readAsDataURL(file)
		})

	// Загрузка файла с компа: либо через upload (сервер), либо в dataURL
	const handleLocalFile = async (file: File) => {
		setUploading(true)
		try {
			const up = await upload?.(file) // если upload есть — грузим, иначе вернётся undefined
			const src = up?.url ?? (await fileToDataUrl(file))
			const alt = up?.name ?? file.name

			setProp((p: MjmlSocialBlockProps) => {
				if (!p.items?.[safeIndex]) return
				p.items[safeIndex] = { ...p.items[safeIndex], src, alt }
			})
			setEditIcon(false)
		} finally {
			setUploading(false)
		}
	}

	// Выбор из галереи
	const handleSelectFromLibrary = () => {
		if (!startFileSelection) return
		// открываем вашу галерею; колбэк вернёт SelectedFileData
		startFileSelection(file => {
			setProp((p: MjmlSocialBlockProps) => {
				if (!p.items?.[safeIndex]) return
				p.items[safeIndex] = {
					...p.items[safeIndex],
					src: file.url,
					alt: file.name || p.items[safeIndex].alt || ''
				}
			})
			setEditIcon(false)
		})
	}

	return (
		<div className='space-y-4'>
			{/* Добавить соцсеть */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='text-gray-500'>
					Добавить соцсеть
				</CUIText>
				<Button view='ghost' size='s' iconLeft={IconAdd} onClick={handleAdd} />
			</div>

			{/* Сортируемый список */}
			<DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
				<SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
					<div className='space-y-2'>
						{items.map((it, idx) => (
							<SortableSocialItem
								key={it.id}
								item={it}
								active={idx === safeIndex}
								onSelect={() => handleSelectAt(idx)}
								onRemove={() => handleRemoveAt(idx)}
							/>
						))}
						{items.length === 0 && (
							<CUIText size='xs' view='secondary'>
								Нет элементов — добавьте первую соцсеть.
							</CUIText>
						)}
					</div>
				</SortableContext>
			</DndContext>

			{/* URL (в стиле твоего образца) */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' view='primary' weight='light' className='w-[80px] truncate'>
					URL <span className='text-red-500'>*</span>
				</CUIText>
				<TextField
					value={selected?.href ?? ''}
					onChange={value =>
						setProp((p: MjmlSocialBlockProps) => {
							if (!p.items?.[safeIndex]) return
							p.items[safeIndex] = { ...p.items[safeIndex], href: value || '' }
						})
					}
					size='s'
					view='clear'
					className='rounded-lg bg-[#F3F5F7] pl-[15px]'
					placeholder='Введите ссылку'
				/>
			</div>

			{/* ALT под URL */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' view='primary' weight='light' className='w-[80px] truncate'>
					Alt текст
				</CUIText>
				<TextField
					value={selected?.alt ?? ''}
					onChange={value =>
						setProp((p: MjmlSocialBlockProps) => {
							if (!p.items?.[safeIndex]) return
							p.items[safeIndex] = { ...p.items[safeIndex], alt: value || '' }
						})
					}
					size='s'
					view='clear'
					className='rounded-lg bg-[#F3F5F7] pl-[15px]'
					placeholder='Введите описание'
				/>
			</div>

			{/* Иконка: «Добавлено!» / чекбокс / загрузчик / замена */}
			<div className='space-y-2'>
				<CUIText size='s' weight='light' className='text-gray-500'>
					Иконка
				</CUIText>

				{selected?.src && !editIcon ? (
					<div className='flex items-center gap-3'>
						<CUIText size='s' view='success'>
							Добавлено!
						</CUIText>
						<img
							src={selected.src}
							alt={selected.alt || selected.name || 'icon'}
							style={{ width: 32, height: 32, borderRadius: 4, display: 'block' }}
							draggable={false}
						/>
						<Button
							view='secondary'
							size='s'
							label='Заменить'
							onClick={() => setEditIcon(true)}
							disabled={uploading || isUploadingToServer}
						/>
					</div>
				) : !editIcon ? (
					<Checkbox
						label='Добавить'
						checked={false}
						onChange={e => setEditIcon(e.target.checked)}
						size='s'
					/>
				) : null}

				{editIcon && (
					<div ref={uploadRef}>
						<ImageUpload
							isLoading={uploading || isUploadingToServer}
							accept='image/png,image/jpeg,image/jpg,image/tiff,image/svg+xml'
							maxSizeMb={5}
							onLibrarySelect={handleSelectFromLibrary}
							onFileSelect={handleLocalFile}
						/>
					</div>
				)}
			</div>

			{/* Размер иконки */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='text-gray-500'>
					Размер иконки
				</CUIText>
				<StepperField
					label=''
					value={String(size)}
					onChange={n =>
						setProp((p: MjmlSocialBlockProps) => {
							p.size = Number(n || 0) || 0
						})
					}
					min={8}
					max={128}
					step={1}
				/>
			</div>

			{/* Отступы между иконками */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='text-gray-500'>
					Отступы между иконками
				</CUIText>
				<StepperField
					label=''
					value={String(gap)}
					onChange={n =>
						setProp((p: MjmlSocialBlockProps) => {
							p.gap = Number(n || 0) || 0
						})
					}
					min={0}
					max={64}
					step={1}
				/>
			</div>

			{/* Выравнивание */}
			<div className='flex items-center justify-between'>
				<CUIText size='s' weight='light' className='text-gray-500'>
					Выравнивание
				</CUIText>
				<AlignButtons
					options={alignOptions}
					value={align}
					onChange={newAlign =>
						setProp((p: MjmlSocialBlockProps) => {
							p.align = newAlign
						})
					}
				/>
			</div>

			{/* Padding */}
			<div>
				<PaddingsControl
					value={{ paddingTop, paddingRight, paddingBottom, paddingLeft }}
					onChange={pad =>
						setProp((p: MjmlSocialBlockProps) => {
							p.paddingTop = pad.paddingTop
							p.paddingRight = pad.paddingRight
							p.paddingBottom = pad.paddingBottom
							p.paddingLeft = pad.paddingLeft
						})
					}
				/>
			</div>
		</div>
	)
}
