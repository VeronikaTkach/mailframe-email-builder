import { Layout } from '@consta/uikit/Layout'
import { Modal } from '@consta/uikit/Modal'

import { StorageModalContent } from './StorageModalContent'
import { StorageModalHeader } from './StorageModalHeader'
import { StorageModalNavigation } from './StorageModalNavigation'
import { StorageProvider } from '@/entities/Storage'

export const StorageModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
	return (
		<StorageProvider value={{ activeView: 'files' }}>
			<Modal isOpen={isOpen} hasOverlay onEsc={onClose} className='h-[80vh] w-[80vw]'>
				<Layout direction='column' className='h-full w-full'>
					<StorageModalHeader onClose={onClose} />
					<Layout direction='row' className='h-full w-full overflow-hidden'>
						<StorageModalNavigation />
						<StorageModalContent />
					</Layout>
				</Layout>
			</Modal>
		</StorageProvider>
	)
}
