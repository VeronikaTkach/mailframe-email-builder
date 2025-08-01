import { useEffect, useRef } from 'react'

import { wrapContentInTemplate } from '../lib/templateWrapper'

import { VIEWPORT_SIZES } from './constants'

interface UsePreviewContentResult {
	iframeRef: React.RefObject<HTMLIFrameElement | null>
	scrollContainerRef: React.RefObject<HTMLDivElement | null>
}

interface UsePreviewContentProps {
	htmlContent: string
	isMobileView: boolean
}

export const usePreviewContent = ({
	htmlContent,
	isMobileView
}: UsePreviewContentProps): UsePreviewContentResult => {
	const iframeRef = useRef<HTMLIFrameElement>(null)
	const scrollContainerRef = useRef<HTMLDivElement>(null)

	// Инициализация iframe с контентом письма
	useEffect(() => {
		const iframe = iframeRef.current
		if (iframe) {
			const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document
			if (iframeDoc) {
				iframeDoc.documentElement.innerHTML = wrapContentInTemplate(htmlContent)

				// Применяем размеры в зависимости от режима просмотра
				const container = iframeDoc.querySelector('.email-container') as HTMLElement
				if (container) {
					const width = isMobileView ? VIEWPORT_SIZES.MOBILE.width : VIEWPORT_SIZES.DESKTOP.width
					container.style.width = `${width}px`
				}
			}
		}
	}, [htmlContent, isMobileView])

	// Синхронизация высоты iframe с содержимым
	useEffect(() => {
		const iframe = iframeRef.current
		if (iframe && iframe.contentWindow) {
			const resizeObserver = new ResizeObserver(() => {
				try {
					const height = iframe.contentDocument?.documentElement.scrollHeight || 1000
					iframe.style.height = `${height}px`
				} catch (e) {
					console.error('Failed to resize iframe', e)
				}
			})

			iframe.addEventListener('load', () => {
				try {
					resizeObserver.observe(iframe.contentDocument?.documentElement as Element)
				} catch (e) {
					console.error('Failed to observe iframe', e)
				}
			})

			return () => {
				resizeObserver.disconnect()
			}
		}
	}, [])

	return {
		iframeRef,
		scrollContainerRef
	}
}
