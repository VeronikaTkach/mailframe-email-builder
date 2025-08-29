import { Copy, GripVertical, Save, Trash2 } from 'lucide-react'
import React from 'react'
import ReactDOM from 'react-dom'

import { type NodeToolbarProps } from '../model/types'

import { PanelButton } from './PanelButton'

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
			className={`fixed flex flex-col items-center transition-all duration-200 ${open ? 'z-10 min-h-32 w-9 rounded-[4px] bg-[var(--accent)] p-1 opacity-100' : 'h-8 w-8 rounded-[4px] bg-[var(--accent)] opacity-50'} `}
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
