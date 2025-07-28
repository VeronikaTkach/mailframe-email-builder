import type { NodeId, SerializedNode } from '@craftjs/core'

const convertNodeToHtml = (nodeId: NodeId, nodes: Record<NodeId, SerializedNode>): string => {
	const node = nodes[nodeId]
	if (!node) return ''

	const { type, props, nodes: childNodes, linkedNodes } = node
	const componentName = typeof type === 'string' ? type : type.resolvedName

	let childrenHtml = (childNodes || [])
		.map((childId: NodeId) => convertNodeToHtml(childId, nodes))
		.join('')

	// Обрабатываем и linkedNodes
	if (linkedNodes) {
		childrenHtml += Object.values(linkedNodes)
			.map((nodeId: NodeId) => convertNodeToHtml(nodeId, nodes))
			.join('')
	}

	switch (componentName) {
		case 'MjmlWrapper':
		case 'Container': {
			// Извлекаем props с дефолтами
			const background = props.background || '#fff'
			const borderRadius = props.borderRadius || 8
			const emailWidth = props.emailWidth || 730
			const padding = props.padding || { top: 0, right: 0, bottom: 0, left: 0 }
			const bgImage = props.bgImageUrl // строка base64 или ссылка
			const hasBgImage = props.hasBgImage

			// Inline style для корня
			const style = [
				`background:${background}`,
				`border-radius:${borderRadius}px`,
				`width:${emailWidth}px`,
				`margin:0 auto`,
				`padding:${padding.top ?? 0}px ${padding.right ?? 0}px ${padding.bottom ?? 0}px ${
					padding.left ?? 0
				}px`,
				hasBgImage && bgImage ? `background-image:url('${bgImage}');background-size:cover;` : '',
				`box-sizing:border-box`
			]
				.filter(Boolean)
				.join(';')

			return `<div style="${style}">
          ${childrenHtml}
        </div>`
		}

		case 'MjmlSection':
			return `<div style="display: flex; gap: 10px; padding: 10px 0;">
          ${childrenHtml}
        </div>`

		case 'MjmlColumn':
			return `<div style="flex-basis: ${props.width || '100%'}; padding: 10px; min-height: 50px;">
          ${childrenHtml}
        </div>`

		case 'MjmlImage': {
			const imageAlign =
				props.align === 'left' ? 'flex-start' : props.align === 'right' ? 'flex-end' : 'center'
			return `<div style="display: flex; justify-content: ${imageAlign}; padding: 5px 0;">
            <img src="${props.src}" alt="${props.alt}" style="width: ${props.width}; max-width: 100%;" />
        </div>`
		}

		case 'MjmlSpacer':
			return `<div style="width: 100%; border-top: ${props.thickness || '2px'} ${
				props.lineStyle || 'dashed'
			} ${props.color || '#dddddd'}; padding: 10px 0;"></div>`

		case 'MjmlSocialBlock': {
			const blockAlign =
				props.align === 'left' ? 'flex-start' : props.align === 'right' ? 'flex-end' : 'center'
			return `<div style="display: flex; justify-content: ${blockAlign}; gap: 10px; padding: 10px 0;">${childrenHtml}</div>`
		}

		case 'MjmlSocialElement':
			return `<a href="${props.href}" target="_blank" style="display: inline-block;">
          <img src="${props.src}" alt="${props.alt}" style="width: 32px;" />
        </a>`

		case 'MjmlText': {
			const Tag = props.tag || 'p'
			return `<${Tag} style="font-size: ${props.fontSize || '16px'}; font-family: ${
				props.fontFamily || 'Inter'
			}; font-weight: ${props.fontWeight || 'normal'}; font-style: ${
				props.fontStyle || 'normal'
			}; text-decoration: ${props.textDecoration || 'none'}; text-align: ${
				props.textAlign || 'left'
			}; line-height: ${props.lineHeight || '1.5'}; color: ${
				props.color || '#33363C'
			}; padding: 5px 0; margin: 0;">${props.text || 'Hi'}</${Tag}>`
		}

		case 'MjmlButton': {
			const buttonAlign =
				props.align === 'left' ? 'flex-start' : props.align === 'right' ? 'flex-end' : 'center'
			return `<div style="display: flex; justify-content: ${buttonAlign}; padding: 5px 0;">
            <button style="color: ${props.color || '#ffffff'}; background-color: ${
							props.backgroundColor || '#007bff'
						}; padding: 10px 15px; border-radius: ${props.borderRadius || '3px'}; border: none; width: ${
							props.width || 'auto'
						};">${props.text || 'Click me'}</button>
        </div>`
		}

		case 'MjmlBlock':
			return `<div style="min-height: 50px; padding: 10px; border: 1px dashed #ddd;">
          ${childrenHtml}
        </div>`

		default:
			return childrenHtml
	}
}

export const generateHtmlFromNodes = (
	nodes: Record<NodeId, SerializedNode>,
	rootNodeId: NodeId = 'ROOT'
): string => {
	const bodyContent = convertNodeToHtml(rootNodeId, nodes)

	return bodyContent
}

export const generateFullHtmlDocument = (
	nodes: Record<NodeId, SerializedNode>,
	rootNodeId: NodeId = 'ROOT'
): string => {
	const bodyContent = generateHtmlFromNodes(nodes, rootNodeId)

	return `
    ${bodyContent}
    `
}

// Для обратной совместимости
export const convertNodesToHtml = generateHtmlFromNodes
