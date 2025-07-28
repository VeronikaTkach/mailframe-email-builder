import { Element, Frame } from '@craftjs/core'
import React from 'react'

import { Container } from '@/entities/EditorBlocks'

interface CanvasProps {
	editorState?: Record<string, unknown> | null
}

export const Canvas: React.FC<CanvasProps> = ({ editorState }) => {
	const frameData = editorState ? JSON.stringify(editorState) : undefined

	return (
		<div className='editor-canvas'>
			<div className='mx-auto pt-[20px]' style={{ maxWidth: 900 }}>
				<Frame data={frameData}>
					<Element is={Container} canvas id='ROOT_CANVAS' />
				</Frame>
			</div>
		</div>
	)
}
