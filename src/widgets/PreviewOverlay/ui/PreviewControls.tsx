import { IconClose } from '@consta/icons/IconClose'
import { IconScreenStroked } from '@consta/icons/IconScreenStroked'
import { Button } from '@consta/uikit/Button'
import { Card } from '@consta/uikit/Card'
import { Smartphone } from 'lucide-react'
import React from 'react'

import type { PreviewControlsProps } from '../model/types'

export const PreviewControls: React.FC<PreviewControlsProps> = ({
	isMobileView,
	onViewToggle,
	onClose,
	desktopWidth,
	mobileWidth = 375,
	desktopLabel = 'Десктопный вид',
	mobileLabel = 'Мобильный вид'
}) => {
	return (
		<div className='-mt-4 mb-4'>
			<div
				className='flex items-center justify-between transition-all duration-300 ease-in-out'
				style={{ width: isMobileView ? mobileWidth : desktopWidth }}
			>
				<Card
					shadow={false}
					border={false}
					className='flex items-center gap-1 !rounded-lg p-1'
					style={{ backgroundColor: 'var(--color-bg-default)' }}
				>
					<Button
						view={isMobileView ? 'clear' : 'ghost'}
						onlyIcon
						iconLeft={IconScreenStroked}
						size='s'
						onClick={() => onViewToggle(false)}
						title={desktopLabel}
					/>
					<Button
						view={isMobileView ? 'ghost' : 'clear'}
						onlyIcon
						iconLeft={() => <Smartphone size={16} />}
						size='s'
						onClick={() => onViewToggle(true)}
						title={mobileLabel}
					/>
				</Card>

				<Card
					shadow={false}
					border={false}
					className='!rounded-lg p-1'
					style={{ backgroundColor: 'var(--color-bg-default)' }}
				>
					<Button
						view='clear'
						onlyIcon
						iconLeft={IconClose}
						size='s'
						onClick={onClose}
						title='Закрыть предпросмотр'
					/>
				</Card>
			</div>
		</div>
	)
}
