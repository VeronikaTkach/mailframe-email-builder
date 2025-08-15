import { useEditor, useNode } from '@craftjs/core'
import React, { useLayoutEffect, useRef } from 'react'

import type { MjmlBlockProps } from './MjmlBlock.types'
import { MjmlBlockSettings } from './MjmlBlockSettings'

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

const toPx = (v?: string | number): number => {
	if (v == null) return 0
	if (typeof v === 'number') return Math.max(0, Math.round(v))
	const m = /([\d.]+)/.exec(v)
	return m ? Math.max(0, Math.round(parseFloat(m[1]))) : 0
}

type BlockInternalProps = MjmlBlockProps & { computedMinHeightPx?: number }

export const MjmlBlock = ({
	children,
	style = {},
	background,
	widthPercent,
	height,
	align = 'left',
	paddingTop,
	paddingRight,
	paddingBottom,
	paddingLeft,
	...rest
}: MjmlBlockProps) => {
	const {
		connectors: { connect, drag },
		id,
		computedMinHeightPx = 40
	} = useNode(node => {
		const p = node.data.props as BlockInternalProps
		return { id: node.id, computedMinHeightPx: p.computedMinHeightPx }
	})

	const { actions } = useEditor()
	const outerRef = useRef<HTMLDivElement | null>(null)
	const contentRef = useRef<HTMLDivElement | null>(null)

	const widthPct = clamp(widthPercent ?? 100, 0, 100)

	const alignMargins: Pick<React.CSSProperties, 'marginLeft' | 'marginRight'> =
		align === 'center'
			? { marginLeft: 'auto', marginRight: 'auto' }
			: align === 'right'
				? { marginLeft: 'auto', marginRight: '0px' }
				: { marginLeft: '0px', marginRight: 'auto' }

	const ptNum = toPx(paddingTop ?? (style.paddingTop as string | number | undefined))
	const pbNum = toPx(paddingBottom ?? (style.paddingBottom as string | number | undefined))
	const verticalPadding = ptNum + pbNum

	const desiredMinH = Math.max(
		toPx(height ?? (style.height as string | number | undefined)),
		toPx(style.minHeight as string | number | undefined),
		40
	)

	const minHeightPx = Math.max(desiredMinH, computedMinHeightPx ?? 40)

	const resolvedStyle: React.CSSProperties = {
		...style,
		background: background ?? (style.background as string) ?? 'rgba(99, 102, 241, 0.05)',
		width: `${widthPct}%`,
		height: 'auto',
		minHeight: `${minHeightPx}px`,
		...alignMargins,
		paddingTop: paddingTop ?? (style.paddingTop as string) ?? '0px',
		paddingRight: paddingRight ?? (style.paddingRight as string) ?? '0px',
		paddingBottom: paddingBottom ?? (style.paddingBottom as string) ?? '0px',
		paddingLeft: paddingLeft ?? (style.paddingLeft as string) ?? '0px',
		boxSizing: 'border-box'
	}

	useLayoutEffect(() => {
		const el = contentRef.current
		if (!el || !id) return

		const measure = () => {
			const contentH = Math.ceil(el.getBoundingClientRect().height)
			const totalH = Math.max(0, contentH + verticalPadding)

			actions.setProp(id, (props: unknown) => {
				const p = props as BlockInternalProps
				if (p.computedMinHeightPx !== totalH) {
					p.computedMinHeightPx = totalH
				}
			})
		}

		measure()

		const ro = new ResizeObserver(measure)
		ro.observe(el)
		return () => ro.disconnect()
	}, [actions, id, verticalPadding, children])

	return (
		<div
			{...rest}
			ref={node => {
				outerRef.current = node
				if (node) connect(drag(node))
			}}
			style={resolvedStyle}
		>
			<div
				ref={contentRef}
				style={{
					width: '100%',
					minHeight: 0,
					boxSizing: 'border-box',
					display: 'flow-root'
				}}
			>
				{children}
			</div>
		</div>
	)
}

MjmlBlock.craft = {
	props: {
		background: 'rgba(99, 102, 241, 0.05)',
		widthPercent: 100,
		height: 'auto',
		align: 'left',
		paddingTop: '0px',
		paddingRight: '0px',
		paddingBottom: '0px',
		paddingLeft: '0px',
		computedMinHeightPx: 40,
		style: {}
	},
	name: 'Блок',
	related: { settings: MjmlBlockSettings },
	rules: { canMoveIn: () => true }
}
