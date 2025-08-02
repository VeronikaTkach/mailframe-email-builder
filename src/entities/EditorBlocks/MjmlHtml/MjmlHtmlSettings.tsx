import { useNode } from '@craftjs/core'
import { useEffect, useState } from 'react'

import { TiptapEditor } from './TiptapEditor'

export const MjmlHtmlSettings = () => {
	const {
		actions: { setProp },
		html
	} = useNode(node => ({
		html: node.data.props.html
	}))

	const [htmlValue, setHtmlValue] = useState(html || '<div>HTML код</div>')

	useEffect(() => {
		setHtmlValue(html || '<div>HTML код</div>')
	}, [html])

	const handleHtmlChange = (value: string) => {
		setHtmlValue(value)
		setProp((props: Record<string, unknown>) => {
			props.html = value
		})
	}

	return (
		<div className='space-y-6'>
			<div>
				<TiptapEditor value={htmlValue} onChange={handleHtmlChange} />
			</div>
		</div>
	)
}
