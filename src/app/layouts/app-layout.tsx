import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'

export function AppLayout() {
	return (
		<>
			<Outlet />
			<Toaster
				position='bottom-right'
				richColors
				closeButton
				icons={{
					success: null,
					error: null,
					loading: null
				}}
			/>
		</>
	)
}
