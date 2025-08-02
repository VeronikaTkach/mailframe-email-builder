import { IconArrowUp } from '@consta/icons/IconArrowUp'
import { IconArtBrush } from '@consta/icons/IconArtBrush'
import { IconCards } from '@consta/icons/IconCards'
import { IconColumns } from '@consta/icons/IconColumns'
import { IconPanelBottom } from '@consta/icons/IconPanelBottom'
import { IconPhoto } from '@consta/icons/IconPhoto'
import { IconShare } from '@consta/icons/IconShare'
import { IconType } from '@consta/icons/IconType'
import { Element } from '@craftjs/core'
import React from 'react'

import type { ComponentConfig } from './types'
import {
	MjmlBlock,
	MjmlButton,
	MjmlHtml,
	MjmlImage,
	MjmlSection,
	MjmlSocialBlock,
	MjmlSocialElement,
	MjmlSpacer,
	MjmlText
} from '@/entities/EditorBlocks'

/**
 * Список компонентов для библиотеки компонентов
 */
export const COMPONENTS: ComponentConfig[] = [
	{
		icon: IconColumns,
		title: 'Сетки',
		component: React.createElement(
			MjmlSection,
			{},
			React.createElement(Element, { is: MjmlBlock, canvas: true }),
			React.createElement(Element, { is: MjmlBlock, canvas: true })
		)
	},
	{
		icon: IconCards,
		title: 'Блок',
		component: MjmlBlock,
		isCanvas: true
	},
	{
		icon: IconType,
		title: 'Текст',
		component: MjmlText,
		componentProps: { text: 'Новый текст' }
	},
	{
		icon: IconPhoto,
		title: 'Картинка',
		component: MjmlImage
	},
	{
		icon: IconPanelBottom,
		title: 'Кнопка',
		component: MjmlButton,
		componentProps: { text: 'Кнопка' }
	},
	{
		icon: IconArrowUp,
		title: 'Отступ',
		component: MjmlSpacer
	},
	{
		icon: IconArtBrush,
		title: 'Редактор',
		component: MjmlHtml,
		componentProps: { html: '<div>Текстовый редактор</div>' }
	},
	{
		icon: IconShare,
		title: 'Соцсети',
		component: MjmlSocialBlock,
		componentProps: {
			children: [
				React.createElement(Element, {
					key: 'fb',
					is: MjmlSocialElement,
					href: 'https://facebook.com',
					src: 'https://i.pinimg.com/originals/7c/cb/40/7ccb40e2fa23d39346cc9dc8691d68b3.jpg',
					alt: 'Facebook'
				}),
				React.createElement(Element, {
					key: 'tw',
					is: MjmlSocialElement,
					href: 'https://twitter.com',
					src: 'https://www.pinclipart.com/picdir/middle/212-2127737_to-submit-articles-for-publication-or-offer-interviews.png',
					alt: 'Twitter'
				}),
				React.createElement(Element, {
					key: 'gg',
					is: MjmlSocialElement,
					href: 'https://google.com',
					src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Icons8-google.svg/640px-Icons8-google.svg.png',
					alt: 'Google'
				})
			]
		}
	}
]
