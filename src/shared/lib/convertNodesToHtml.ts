import type { NodeId, SerializedNode } from '@craftjs/core'
import { marked } from 'marked'

type SocialItemLike = {
	id: string
	name?: string
	href?: string
	src: string
}

// Функция для преобразования Markdown-ссылок с {color="#hex" underline} в HTML
function replaceStyledLinks(md: string): string {
	return md.replace(/\[([^\]]+)\]\(([^)\s]+)\)\{([^}]+)\}/g, (_m, text, url, attrs) => {
		let underline = false
		let color: string | undefined
		const attrPattern = /(\w+)="([^"]+)"|underline/g
		let match

		while ((match = attrPattern.exec(attrs))) {
			if (match[0] === 'underline') underline = true
			if (match[1] === 'color') color = match[2]
		}

		const styleParts: string[] = []
		if (underline) styleParts.push('text-decoration: underline')
		if (color) styleParts.push(`color: ${color}`)
		const styleAttr = styleParts.length ? ` style="${styleParts.join('; ')}"` : ''
		return `<a href="${url}"${styleAttr} target="_blank" rel="noopener noreferrer">${text}</a>`
	})
}

const markdownToHtml = (markdown: string): string => {
	const styledMd = replaceStyledLinks(markdown)
	return marked.parse(styledMd) as string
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
			const emailWidth = props.emailWidth || 600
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
			const tdAlign =
				props.align === 'right' ? 'right' : props.align === 'center' ? 'center' : 'left'

			const paddingTop = props.paddingTop || '0px'
			const paddingRight = props.paddingRight || '0px'
			const paddingBottom = props.paddingBottom || '0px'
			const paddingLeft = props.paddingLeft || '0px'

			// размеры картинки
			const width = props.width || 'auto'
			const heightStyle = props.height ? `height:${props.height};` : ''
			const radiusStyle = props.borderRadius ? `border-radius:${props.borderRadius};` : ''

			const imgStyles =
				`display:block; border:0; outline:none; text-decoration:none;` +
				`max-width:100%; ${heightStyle} ${radiusStyle}`

			const imgTag = `<img src="${props.src}" alt="${props.alt || ''}" style="${imgStyles}" ${width !== 'auto' ? `width="${String(width).replace(/px$/, '')}"` : ''} />`
			const content = props.href
				? `<a href="${props.href}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">${imgTag}</a>`
				: imgTag

			return `
							<table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
								<tr>
									<td align="${tdAlign}" style="padding:${paddingTop} ${paddingRight} ${paddingBottom} ${paddingLeft};">
										${content}
									</td>
								</tr>
							</table>
						`
		}

		case 'MjmlSpacer': {
			const mode = props.mode || 'space'
			const thickness = props.thickness || '2px'
			const width = (props.width ?? 'auto') === 'auto' ? '100%' : props.width
			const color = props.color || '#dddddd'
			const lineStyleVal = (props.lineStyle && props.lineStyle.value) || props.lineStyle || 'solid'
			const align = props.align || 'left'
			const background = props.background ?? '#FFFFFF'

			const paddingStyles = `padding-top:${props.paddingTop || '0px'};padding-right:${props.paddingRight || '0px'};padding-bottom:${props.paddingBottom || '0px'};padding-left:${props.paddingLeft || '0px'};`

			const wrapperOpen = `<div style="background:${background};${paddingStyles}text-align:${align};">`
			const wrapperClose = `</div>`

			if (mode === 'space') {
				const h = thickness && thickness !== 'auto' ? thickness : '0px'
				return `${wrapperOpen}<div style="height:${h};"></div>${wrapperClose}`
			}

			const line = `<div style="display:inline-block;width:${width};border-bottom:${thickness} ${lineStyleVal} ${color};"></div>`
			return `${wrapperOpen}${line}${wrapperClose}`
		}

		case 'MjmlSocialBlock': {
			const items = (props.items || []) as SocialItemLike[]
			const size = props.size || 32
			const gap = Math.max(0, props.gap ?? 10)

			const tdAlign =
				props.align === 'right' ? 'right' : props.align === 'center' ? 'center' : 'left'

			const pt = props.paddingTop || '0px'
			const pr = props.paddingRight || '0px'
			const pb = props.paddingBottom || '0px'
			const pl = props.paddingLeft || '0px'
			const background = props.background || 'transparent'

			const iconCell = (it: SocialItemLike) => `
					<td style="padding:0; line-height:0;">
						<a href="${it.href || '#'}" target="_blank" rel="noopener noreferrer" style="display:inline-block; text-decoration:none;">
							<img src="${it.src}"
									alt="${it.name || 'social'}"
									width="${size}" height="${size}"
									style="display:block; border:0; outline:none; text-decoration:none; width:${size}px; height:${size}px;" />
						</a>
					</td>
				`
			const spacerCell =
				gap > 0
					? `<td width="${gap}" style="padding:0; font-size:0; line-height:0;">&nbsp;</td>`
					: ''

			const rowCells = items
				.map((it, idx) => iconCell(it) + (idx < items.length - 1 ? spacerCell : ''))
				.join('')

			return `
							<table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background:${background};">
								<tr>
									<td align="${tdAlign}" style="padding:${pt} ${pr} ${pb} ${pl};">
										<table role="presentation" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
											<tr>
												${rowCells}
											</tr>
										</table>
									</td>
								</tr>
							</table>
						`
		}

		case 'MjmlSocialElement':
			return `<a href="${props.href}" target="_blank" style="display: inline-block;">
          <img src="${props.src}" alt="${props.alt}" style="width: 32px;" />
        </a>`

		case 'MjmlHtml': {
			const htmlContent = props.html || '<div>Текстовый редактор</div>'

			const containerStyles = `
				margin-top:${props.marginTop || '0px'};
				margin-right:${props.marginRight || '0px'};
				margin-bottom:${props.marginBottom || '0px'};
				margin-left:${props.marginLeft || '0px'};
				padding:10px;
				box-sizing:border-box;
				overflow:visible;
				word-break:break-word;
				overflow-wrap:anywhere;
				white-space:normal;
			`.replace(/\s+/g, ' ')

			const tiptapStyles = `
				<style>
						.tiptap-display p { margin-bottom: 12px; }
						.tiptap-display h1, .tiptap-display h2, .tiptap-display h3 { margin-top: 16px; margin-bottom: 8px; font-weight: 600; }
						.tiptap-display h1 { font-size: 24px; }
						.tiptap-display h2 { font-size: 20px; }
						.tiptap-display h3 { font-size: 18px; }
						.tiptap-display ul, .tiptap-display ol { padding-left: 24px; margin-bottom: 12px; }
						.tiptap-display ul { list-style-type: disc; }
						.tiptap-display ol { list-style-type: decimal; }
						.tiptap-display a { color: #3b82f6; text-decoration: underline; }
						.tiptap-display img { max-width: 100%; height: auto; }
						.tiptap-display blockquote { border-left: 3px solid #e2e8f0; padding-left: 16px; margin-left: 0; color: #64748b; }
						.tiptap-display pre { background-color: #f1f5f9; padding: 12px; border-radius: 4px; overflow-x: auto; }
						.tiptap-display code { background-color: #f1f5f9; padding: 2px 4px; border-radius: 4px; }
						.tiptap-display ul[data-type="taskList"] { list-style: none; padding: 0; }
						.tiptap-display ul[data-type="taskList"] li { display: flex; align-items: flex-start; }
						.tiptap-display ul[data-type="taskList"] li > label { margin-right: 8px; margin-top: 4px; }
						.tiptap-display ul[data-type="taskList"] li > div { margin-top: 0; }

						.tiptap-display table {
							border-collapse: collapse;
							width: 100%;
							table-layout: auto;
						}
						.tiptap-display th,
						.tiptap-display td {
							border: 1px solid #d4d4d4;
							padding: 6px 8px;
							background: #fff;
						}
						.tiptap-display th {
							background: #f5f7fa;
							font-weight: 600;
							text-align: center;
							vertical-align: middle;
						}
						.tiptap-display td {
							text-align: left;
							vertical-align: middle;
						}
				</style>
			`

			return `${tiptapStyles}<div class="tiptap-display" style="${containerStyles}">
				${htmlContent}
			</div>`
		}

		case 'MjmlText': {
			const htmlContent = markdownToHtml(props.text || 'Введите текст...')

			const paddingStyles = `padding-top:${props.paddingTop || '0px'};padding-right:${props.paddingRight || '0px'};padding-bottom:${props.paddingBottom || '0px'};padding-left:${props.paddingLeft || '0px'};`

			const containerStyle = `
				font-size: ${props.fontSize || '14px'};
				font-family: ${props.fontFamily || 'Arial'};
				font-weight: ${props.fontWeight || 'normal'};
				font-style: ${props.fontStyle || 'normal'};
				text-decoration: ${props.textDecoration || 'none'};
				text-align: ${props.textAlign || 'left'};
				line-height: ${props.lineHeight || '1.5'};
				color: ${props.color || '#33363C'};
				${paddingStyles}
				text-transform: ${props.textTransform || 'none'};
				background-color: ${props.backgroundColor || 'transparent'};
				border-radius: ${props.borderRadius || '0px'};
				letter-spacing: ${props.letterSpacing || 'normal'};
			`.replace(/\s+/g, ' ')

			const additionalStyles = `
				<style>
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
					.mjml-text-container a {
						color: inherit;
						text-decoration: inherit;
					}
				</style>
			`

			return `${additionalStyles}<div class="mjml-text-container" style="${containerStyle}">${htmlContent}</div>`
		}

		case 'MjmlButton': {
			const buttonAlign =
				props.align === 'left' ? 'flex-start' : props.align === 'right' ? 'flex-end' : 'center'

			const paddingStyles = `padding-top:${props.paddingTop || '0px'};padding-right:${props.paddingRight || '0px'};padding-bottom:${props.paddingBottom || '0px'};padding-left:${props.paddingLeft || '0px'};`

			const buttonHtml = `<button style="color: ${props.color || '#ffffff'}; background-color: ${
				props.backgroundColor || '#007bff'
			}; padding: 10px 15px; border-radius: ${props.borderRadius || '3px'}; border: none; width: ${
				props.width || 'auto'
			}; ${props.height ? `height: ${props.height};` : ''}">${props.text || 'Click me'}</button>`

			const buttonWithLink = props.url
				? `<a href="${props.url}" target="_blank" rel="noopener noreferrer">${buttonHtml}</a>`
				: buttonHtml

			return `<div style="display: flex; justify-content: ${buttonAlign}; ${paddingStyles}">
				${buttonWithLink}
			</div>`
		}

		case 'MjmlBlock': {
			const bg = props.background ?? 'transparent'

			const rawWp = props.widthPercent
			const wp =
				typeof rawWp === 'number' ? rawWp : rawWp != null ? Number.parseFloat(String(rawWp)) : 100
			const widthPercent = Number.isFinite(wp) ? Math.max(0, Math.min(100, wp)) : 100

			const heightCss = props.height && props.height !== 'auto' ? String(props.height) : null
			const tdAlign =
				props.align === 'center' ? 'center' : props.align === 'right' ? 'right' : 'left'

			const pt = props.paddingTop || '0px'
			const pr = props.paddingRight || '0px'
			const pb = props.paddingBottom || '0px'
			const pl = props.paddingLeft || '0px'

			return `
						<table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
							<tr>
								<td align="${tdAlign}" valign="top" style="vertical-align:top;">
									<table role="presentation" width="${widthPercent}%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse; background:${bg};">
										<tr>
											<td valign="top" style="vertical-align:top; padding:${pt} ${pr} ${pb} ${pl}; box-sizing:border-box; ${heightCss ? `height:${heightCss};` : ''} min-height:40px;">
												${childrenHtml}
											</td>
										</tr>
									</table>
								</td>
							</tr>
						</table>
					`
		}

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
