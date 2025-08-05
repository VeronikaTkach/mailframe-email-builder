import { IconClose } from '@consta/icons/IconClose'
import { Button } from '@consta/uikit/Button'
import { Text } from '@consta/uikit/Text'

export const StorageModalHeader = ({ onClose }: { onClose: () => void }) => {
	return (
		<header className='flex w-full items-center justify-between border-b border-gray-200 bg-white px-8 py-5 shadow-sm'>
			<div className='flex min-w-0 items-center gap-4'>
				<Button
					view='secondary'
					iconLeft={IconClose}
					size='s'
					className='rounded-full border border-gray-200'
					style={{
						boxShadow: '0px 2px 8px 0px rgba(0,32,51,0.16)',
						border: '1px solid #E5E6EB',
						width: '40px',
						height: '40px'
					}}
					onClick={() => onClose()}
				/>
				<Text size='xl' view='primary' weight='bold'>
					Хранилище
				</Text>
			</div>
		</header>
	)
}
