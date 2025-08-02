import type { Node, NodeId, SerializedNode } from '@craftjs/core'
import type { DragEvent, MouseEvent, RefObject } from 'react'

export type CopyNodeActions = {
	add: (node: Node, parentId: NodeId, index?: number) => void
	deserialize: (nodes: Record<string, SerializedNode>) => void
}

export type CopyNodeQuery = {
	getSerializedNodes: () => Record<string, SerializedNode>
}

export type NodeToolbarProps = {
	deletable: boolean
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
