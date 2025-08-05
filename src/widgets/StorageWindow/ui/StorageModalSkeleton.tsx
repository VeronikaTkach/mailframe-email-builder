import { SkeletonBrick, SkeletonText } from '@consta/uikit/Skeleton'

export const StorageModalSkeleton = () => {
	return (
		<div className='p-8'>
			<div className='mt-8 grid grid-cols-4 gap-4'>
				{Array.from({ length: 8 }).map((_, index) => (
					<div key={index} className='rounded border border-gray-100 p-4'>
						<SkeletonBrick height={120} className='mb-2' />
						<SkeletonText rows={1} fontSize='m' className='mb-1' />
						<div style={{ width: '40%' }}>
							<SkeletonText rows={1} fontSize='s' />
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
