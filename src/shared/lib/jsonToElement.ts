import React from 'react'

import { Container } from '../../entities/EditorBlocks/Container'
import { MjmlButton } from '../../entities/EditorBlocks/MjmlButton'
import { MjmlColumn } from '../../entities/EditorBlocks/MjmlColumn'
import { MjmlImage } from '../../entities/EditorBlocks/MjmlImage'
import { MjmlSection } from '../../entities/EditorBlocks/MjmlSection/MjmlSection'
import { MjmlSpacer } from '../../entities/EditorBlocks/MjmlSpacer/MjmlSpacer'
import { MjmlWrapper } from '../../entities/EditorBlocks/MjmlWrapper/MjmlWrapper'
import { MjmlSocialBlock } from '../../entities/MjmlSocialBlock'
import { MjmlText } from '../../entities/MjmlText/MjmlText'

export const components = {
	Container,
	MjmlButton,
	MjmlColumn,
	MjmlImage,
	MjmlSection,
	MjmlSocialBlock,
	MjmlSpacer,
	MjmlText,
	MjmlWrapper
}

export type NodeData = {
	type: { resolvedName: string }
	isCanvas?: boolean
	props: Record<string, unknown>
	displayName: string
	custom?: Record<string, unknown>
	hidden?: boolean
	nodes: NodeData[]
	linkedNodes?: Record<string, string>
}

export const jsonToElement = (nodeData: NodeData): React.ReactElement | null => {
	const {
		type: { resolvedName },
		props,
		nodes
	} = nodeData

	// eslint-disable-next-line @typescript-eslint/ban-ts-comment
	// @ts-ignore
	const Component = components[resolvedName]

	if (!Component) {
		return null
	}

	const children = nodes.map(jsonToElement).filter(Boolean)

	return React.createElement(Component, props, ...children)
}
