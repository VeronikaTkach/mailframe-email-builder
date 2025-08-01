import { Copy, GripVertical, Save, Trash2 } from 'lucide-react'
import React, { type DragEvent, type MouseEvent } from 'react'
import ReactDOM from 'react-dom'

import { PanelButton } from './PanelButton'

type NodeToolbarProps = {
	deletable: boolean
	indicatorRef: React.RefObject<HTMLDivElement | null>
	dragRef: React.Ref<HTMLButtonElement>
	onMouseEnter: () => void
	onMouseLeave: () => void
	onDragStart: (e: DragEvent) => void
	onCopy: (e: MouseEvent) => void
	onDelete: (e: MouseEvent) => void
	onSave: (e: MouseEvent) => void
}

export const NodeToolbar = ({
	deletable,
	indicatorRef,
	dragRef,
	onMouseEnter,
	onMouseLeave,
	onDragStart,
	onCopy,
	onDelete,
	onSave
}: NodeToolbarProps) => {
	const [open, setOpen] = React.useState(false)

	return ReactDOM.createPortal(
		<div
			ref={indicatorRef}
			onMouseEnter={() => {
				setOpen(true)
				onMouseEnter()
			}}
			onMouseLeave={() => {
				setOpen(false)
				onMouseLeave()
			}}
			className={`fixed z-[10] flex flex-col items-center transition-all duration-200 ${open ? 'min-h-32 w-9 rounded-xl bg-[var(--accent)] p-1 opacity-100' : 'h-8 w-8 rounded-xl bg-[var(--accent)] opacity-50'} `}
		>
			<PanelButton
				title='Переместить'
				ref={dragRef}
				onDragStart={onDragStart}
				data-drag-handle='RenderNode'
			>
				<GripVertical size={16} />
			</PanelButton>
			{open && (
				<>
					<PanelButton title='Сохранить' onClick={onSave}>
						<Save size={16} />
					</PanelButton>
					<PanelButton title='Копировать' onClick={onCopy}>
						<Copy size={16} />
					</PanelButton>
					{deletable ? (
						<PanelButton title='Удалить' onClick={onDelete}>
							<Trash2 size={16} />
						</PanelButton>
					) : null}
				</>
			)}
		</div>,
		document.body
	)
}
