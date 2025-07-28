import { useEditorTemplateStore } from '../model/editor.store'

export const AutosaveIndicator = () => {
	const { autosaveStatus, lastSaved } = useEditorTemplateStore()

	let statusText = ''
	let statusColor = ''
	let dotColor = ''
	let isPulsing = false

	switch (autosaveStatus) {
		case 'idle':
			statusText = 'Сохранено'
			statusColor = 'text-green-500'
			dotColor = 'bg-green-500'
			isPulsing = false
			break
		case 'pending':
			statusText = 'Сохранение...'
			statusColor = 'text-yellow-500'
			dotColor = 'bg-yellow-500'
			isPulsing = true
			break
		case 'success':
			statusText = `Сохранено`
			statusColor = 'text-green-500'
			dotColor = 'bg-green-500'
			isPulsing = false
			break
		case 'error':
			statusText = 'Ошибка сохранения'
			statusColor = 'text-red-500'
			dotColor = 'bg-red-500'
			isPulsing = false
			break
	}

	return (
		<div className='flex items-center'>
			<div className={`relative mr-2 flex items-center`}>
				<span
					className={`${isPulsing ? 'animate-pulse' : ''} h-2 w-2 rounded-full ${dotColor}`}
				></span>
				{isPulsing && (
					<span className='absolute top-0 left-0 h-2 w-2 animate-ping rounded-full bg-yellow-500 opacity-75'></span>
				)}
			</div>
			<span className={`mr-2 ${statusColor}`}>{statusText}</span>
			{lastSaved && (
				<span className='text-sm text-gray-500'>
					{new Date(lastSaved).toLocaleTimeString('ru-RU')}
				</span>
			)}
		</div>
	)
}
