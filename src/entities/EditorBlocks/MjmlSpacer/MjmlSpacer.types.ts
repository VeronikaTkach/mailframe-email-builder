import type { IconComponent } from '@consta/icons/Icon'

export type AlignOption = {
	Icon: IconComponent
	value: 'left' | 'center' | 'right'
	title: string
}

export type LineStyleOption = { label: string; value: 'solid' | 'dashed' | 'dotted' }

export type Align = 'left' | 'center' | 'right'

export interface MjmlSpacerProps {
	thickness: string
	lineStyle: LineStyleOption
	color: string

	align?: Align
	background?: string

	paddingTop?: string
	paddingRight?: string
	paddingBottom?: string
	paddingLeft?: string
}
