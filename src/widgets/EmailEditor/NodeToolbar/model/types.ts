import type { DragEvent, MouseEvent, RefObject } from 'react'

export type NodeToolbarProps = {
	deletable: boolean
	isMjmlBlock: boolean
	indicatorRef: RefObject<HTMLDivElement | null>
	dragRef: React.Ref<HTMLButtonElement>
	onMouseEnter: () => void
	onMouseLeave: () => void
	onDragStart: (e: DragEvent) => void
	onCopy: (e: MouseEvent) => void
	onDelete: (e: MouseEvent) => void
	onSave: (e: MouseEvent) => void
}

export type PanelButtonProps = {
	children: React.ReactNode
	onClick?: (e: React.MouseEvent) => void
	title?: string
	onDragStart?: (e: React.DragEvent) => void
	'data-drag-handle'?: string
}

export type RenderNodeProps = {
	render: React.ReactElement
}
