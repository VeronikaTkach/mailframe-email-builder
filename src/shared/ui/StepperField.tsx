import { Button } from '@consta/uikit/Button'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import React from 'react'

interface StepperFieldProps {
	label?: string
	value: string | number
	min?: number
	max?: number
	step?: number
	onChange: (value: number) => void
	className?: string
	disabled?: boolean
	placeholder?: string
}

export const StepperField: React.FC<StepperFieldProps> = ({
	label,
	value,
	min = 0,
	max = 9999,
	step = 1,
	onChange,
	className,
	disabled = false,
	placeholder
}) => {
	const numericValue = Number(value) || 0

	const handleChange = (v: string | null) => {
		let n = parseInt((v ?? '').replace(/[^\d]/g, ''), 10) || 0
		if (n < min) n = min
		if (n > max) n = max
		onChange(n)
	}

	return (
		<div className={`flex flex-col items-start ${className || ''}`}>
			{label && (
				<Text view='secondary' size='xs' className='mb-1'>
					{label}
				</Text>
			)}
			<div className='flex items-center rounded-[6px] border border-gray-100'>
				<Button
					size='s'
					label='−'
					view='ghost'
					disabled={numericValue <= min || disabled}
					onClick={() => onChange(Math.max(numericValue - step, min))}
				/>
				<TextField
					type='number'
					value={String(numericValue)}
					onChange={handleChange}
					size='s'
					disabled={disabled}
					view='clear'
					incrementButtons={false}
					placeholder={placeholder}
					style={{ width: '56px' }}
					className='stepper-input-center'
				/>

				<Button
					size='s'
					label='+'
					view='ghost'
					disabled={numericValue >= max || disabled}
					onClick={() => onChange(Math.min(numericValue + step, max))}
				/>
			</div>
		</div>
	)
}
