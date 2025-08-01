import { useLoaderData } from 'react-router-dom'

import { ModuleList } from './ModuleList'
import { ModuleSearch } from './ModuleSearch'
import { type GetBlocksResponseDto, ReusableBlocksProvider } from '@/entities/ReusableBlocks'
import { type GetTagsResponseDto, TagsStoreProvider } from '@/entities/Tags'

export const ModulesLibrary = () => {
	const { blocks, tags } = useLoaderData() as {
		blocks: GetBlocksResponseDto
		tags: GetTagsResponseDto
	}

	return (
		<div className='flex h-full flex-col'>
			<ReusableBlocksProvider value={blocks}>
				<TagsStoreProvider value={tags}>
					<div className='flex-none px-4'>
						<ModuleSearch />
					</div>
					<div className='flex-1 overflow-y-auto p-2'>
						<ModuleList />
					</div>
				</TagsStoreProvider>
			</ReusableBlocksProvider>
		</div>
	)
}
