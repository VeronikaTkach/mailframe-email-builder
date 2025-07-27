import { Button } from '@consta/uikit/Button'
import { Modal } from '@consta/uikit/Modal'
import { Text } from '@consta/uikit/Text'

import { useTemplatesStore } from '../model/templates.store'

export const SendTestEmailModal = () => {
	const { modals, operationTemplateId, closeSendTestModal, sendTestEmail, loading, errors } =
		useTemplatesStore()

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		const formData = new FormData(event.currentTarget)
		const recipientEmail = formData.get('email') as string
		if (operationTemplateId && recipientEmail) {
			sendTestEmail(operationTemplateId, { recipientEmail })
		}
	}

	return (
		<Modal
			isOpen={modals.sendTest}
			onClickOutside={closeSendTestModal}
			onEsc={closeSendTestModal}
			hasOverlay
		>
			<form onSubmit={handleSubmit} className='p-6'>
				<Text as='h3' size='l' view='primary' weight='bold' className='mb-4'>
					Отправить тестовое письмо
				</Text>
				<div className='mb-4'>
					<label htmlFor='email-input' className='mb-1 block text-sm font-medium text-gray-700'>
						Email получателя
					</label>
					<input
						type='email'
						name='email'
						id='email-input'
						required
						className='w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none'
						placeholder='test@example.com'
					/>
				</div>
				{errors.sendingTest && (
					<Text view='alert' size='s' className='mb-4'>
						{errors.sendingTest}
					</Text>
				)}
				<div className='flex justify-end gap-4'>
					<Button
						label='Отмена'
						view='ghost'
						onClick={closeSendTestModal}
						disabled={loading.sendingTest}
					/>
					<Button type='submit' label='Отправить' view='primary' loading={loading.sendingTest} />
				</div>
			</form>
		</Modal>
	)
}
