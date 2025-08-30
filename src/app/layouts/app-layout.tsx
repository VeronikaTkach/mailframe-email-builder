import { Toaster } from '@/shared/lib'
import { Outlet } from 'react-router-dom'

export function AppLayout() {
	return (
		<>
			<Outlet />
		    <Toaster  />
		</>
	)
}
