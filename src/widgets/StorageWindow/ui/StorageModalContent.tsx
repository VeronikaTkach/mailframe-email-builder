import { Layout } from '@consta/uikit/Layout'
import { Text } from '@consta/uikit/Text'
import { useEffect } from 'react'

import { StorageModalSkeleton } from './StorageModalSkeleton'
import { useStorageStore } from '@/entities/Storage'

export const StorageModalContent = () => {
	const { items, loading, activeView, trashedFiles, fetchStorageItems, fetchTrashedFiles } =
		useStorageStore()

	useEffect(() => {
		if (activeView === 'trash') {
			fetchTrashedFiles()
		} else {
			fetchStorageItems()
		}
	}, [activeView, fetchStorageItems, fetchTrashedFiles])

	const isLoading = activeView === 'trash' ? loading.trashedFiles : loading.items
	const currentItems =
		activeView === 'trash' ? trashedFiles.items : [...items.folders, ...items.files]
	const isEmpty = !currentItems.length

	return (
		<Layout
			flex={1}
			direction='column'
			className='scroll-inset overflow-y-auto'
			style={{
				backgroundColor: 'var(--color-bg-secondary)'
			}}
		>
			<Layout
				direction='column'
				className='m-8 rounded-xl'
				style={{
					backgroundColor: 'var(--color-bg-default)'
				}}
			>
				{isLoading ? (
					<StorageModalSkeleton />
				) : isEmpty ? (
					<div className='flex h-full items-center justify-center p-8'>
						<div className='text-center'>
							<Text size='l'>Здесь пока ничего нет</Text>
						</div>
					</div>
				) : (
					<div className='p-8'>
						<ul>
							{currentItems.map(item => (
								<li key={item.id}>
									<Text>
										{'filesCount' in item ? '📁' : '📄'} {item.name}
									</Text>
								</li>
							))}
						</ul>
					</div>
				)}
			</Layout>
		</Layout>
	)
}
