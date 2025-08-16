import React from 'react'

import { DEFAULT_DESKTOP_WIDTH, VIEWPORT_SIZES } from '../model/constants'
import type { PreviewOverlayProps } from '../model/types'
import { usePreviewMode } from '../model/usePreviewMode'

import { PreviewContent } from './PreviewContent'
import { PreviewControls } from './PreviewControls'

const extractDesktopWidth = (html: string): number => {
	// 1) пробуем data-email-width
	const byData = html.match(/data-email-width=["']?(\d{2,4})["']?/i)?.[1]
	if (byData) return Number(byData)

	// 2) пробуем max-width:<n>px
	const byMaxW = html.match(/max-width:\s*(\d{2,4})px/i)?.[1]
	if (byMaxW) return Number(byMaxW)

	// 3) пробуем width="<n>" внутри mso-таблицы
	const byMso = html.match(/<table[^>]*width=["']?(\d{2,4})["']?[^>]*>/i)?.[1]
	if (byMso) return Number(byMso)

	return DEFAULT_DESKTOP_WIDTH
}

export const PreviewOverlay: React.FC<PreviewOverlayProps> = ({ htmlContent, onClose }) => {
	const { isMobileView, containerRef, handleViewToggle } = usePreviewMode()

	const desktopWidth = React.useMemo(() => extractDesktopWidth(htmlContent), [htmlContent])

	return (
		<div
			className='fixed top-20 right-0 bottom-0 left-0 flex items-center justify-center'
			style={{ backgroundColor: 'var(--color-bg-secondary)' }}
		>
			<div ref={containerRef} className='transition-all duration-300 ease-in-out'>
				<PreviewControls
					isMobileView={isMobileView}
					onViewToggle={handleViewToggle}
					onClose={onClose}
					desktopWidth={desktopWidth}
					mobileWidth={VIEWPORT_SIZES.MOBILE.width}
					desktopLabel='Десктопный вид'
					mobileLabel={VIEWPORT_SIZES.MOBILE.label}
				/>
				<PreviewContent
					htmlContent={htmlContent}
					isMobileView={isMobileView}
					desktopWidth={desktopWidth}
				/>
			</div>
		</div>
	)
}
