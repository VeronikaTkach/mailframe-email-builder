import { Text } from '@consta/uikit/Text'
import React from 'react'

type TBackgroundValue = string // '#RRGGBB' | 'transparent'

export interface BackgroundControlProps {
	value: TBackgroundValue
	onChange: (value: TBackgroundValue) => void
	label?: string
	transparentLabel?: string
	defaultColor?: string
	className?: string
}

export const BackgroundControl: React.FC<BackgroundControlProps> = ({
	value,
	onChange,
	label = 'Фон блока',
	transparentLabel = 'Прозрачный фон',
	defaultColor = '#FFFFFF',
	className
}) => {
	const initialColor = value !== 'transparent' ? value : defaultColor
	const [lastColor, setLastColor] = React.useState<string>(initialColor)

	// если снаружи пришёл новый цвет — обновим lastColor
	React.useEffect(() => {
		if (value !== 'transparent') setLastColor(value)
	}, [value])

	const isTransparent = value === 'transparent'

	const handleColorChange = (hex: string) => {
		setLastColor(hex)
		onChange(hex)
	}

	const handleTransparentToggle = (checked: boolean) => {
		if (checked) {
			onChange('transparent')
		} else {
			onChange(lastColor || defaultColor)
		}
	}

	return (
		<div className={className}>
			{/* Заголовок + пикер */}
			<div className='flex items-center justify-between'>
				<Text size='s' weight='light' className='mb-2 text-gray-500'>
					{label}
				</Text>

				<div className='mb-1 flex items-center gap-2 rounded-lg bg-[#F3F5F7] px-3 py-2'>
					<input
						type='color'
						value={isTransparent ? lastColor || defaultColor : value}
						onChange={e => handleColorChange(e.target.value)}
						className='h-6 w-6 rounded border-none bg-transparent p-0'
						disabled={isTransparent}
					/>
					<input
						type='text'
						value={value}
						readOnly
						className='w-24 border-none bg-transparent text-sm font-medium text-[#23272F] focus:outline-none'
						maxLength={15}
					/>
				</div>
			</div>

			{/* Чекбокс "Прозрачный фон" */}
			<label className='flex cursor-pointer items-center justify-end gap-2 text-sm text-gray-500'>
				<input
					type='checkbox'
					checked={isTransparent}
					onChange={e => handleTransparentToggle(e.target.checked)}
				/>
				{transparentLabel}
			</label>
		</div>
	)
}
