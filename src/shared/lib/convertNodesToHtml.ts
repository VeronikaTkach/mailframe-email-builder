import type { NodeId, SerializedNode } from '@craftjs/core'
import { marked } from 'marked'

// Функция для преобразования Markdown в HTML
const markdownToHtml = (markdown: string): string => {
	return marked.parse(markdown) as string
}

const convertNodeToHtml = (nodeId: NodeId, nodes: Record<NodeId, SerializedNode>): string => {
	const node = nodes[nodeId]
	if (!node) return ''

	const { type, props, nodes: childNodes, linkedNodes } = node
	const componentName = typeof type === 'string' ? type : type.resolvedName

	let childrenHtml = (childNodes || [])
		.map((childId: NodeId) => convertNodeToHtml(childId, nodes))
		.join('')

	if (linkedNodes) {
		childrenHtml += Object.values(linkedNodes)
			.map((nodeId: NodeId) => convertNodeToHtml(nodeId, nodes))
			.join('')
	}

	switch (componentName) {
		case 'MjmlWrapper':
		case 'Container': {
			const background = props.background || '#fff'
			const borderRadius = props.borderRadius || 8
			const emailWidth = props.emailWidth || 730
			const padding = props.padding || { top: 0, right: 0, bottom: 0, left: 0 }
			const bgImage = props.bgImageUrl
			const hasBgImage = props.hasBgImage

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
			// Преобразуем Markdown в HTML
			const htmlContent = markdownToHtml(props.text || 'Hi')

			// Стили для контейнера текста
			const containerStyle = `font-size: ${props.fontSize || '16px'}; font-family: ${
				props.fontFamily || 'Inter'
			}; font-weight: ${props.fontWeight || 'normal'}; font-style: ${
				props.fontStyle || 'normal'
			}; text-decoration: ${props.textDecoration || 'none'}; text-align: ${
				props.textAlign || 'left'
			}; line-height: ${props.lineHeight || '1.5'}; color: ${
				props.color || '#33363C'
			}; padding: 5px 0; margin: 0;`

			const additionalStyles = `
				<style>
					.mjml-text-container table {
						border-collapse: collapse;
						width: 100%;
						margin: 10px 0;
					}
					.mjml-text-container th, .mjml-text-container td {
						border: 1px solid #ddd;
						padding: 8px;
						text-align: left;
					}
					.mjml-text-container th {
						background-color: #f2f2f2;
					}
					.mjml-text-container ul, .mjml-text-container ol {
						padding-left: 20px;
						margin: 10px 0;
					}
					.mjml-text-container li {
						margin-bottom: 5px;
					}
					.mjml-text-container p {
						margin: 10px 0;
					}
					.mjml-text-container h1, .mjml-text-container h2, .mjml-text-container h3, .mjml-text-container h4 {
						margin-top: 15px;
						margin-bottom: 10px;
					}
					.mjml-text-container code {
						background-color: #f5f5f5;
						padding: 2px 4px;
						border-radius: 3px;
						font-family: monospace;
					}
					.mjml-text-container pre {
						background-color: #f5f5f5;
						padding: 10px;
						border-radius: 3px;
						overflow-x: auto;
					}
					.mjml-text-container blockquote {
						border-left: 4px solid #ddd;
						padding-left: 15px;
						margin-left: 0;
						margin-right: 0;
						font-style: italic;
					}
				</style>
			`

			return `${additionalStyles}<div class="mjml-text-container" style="${containerStyle}">${htmlContent}</div>`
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
