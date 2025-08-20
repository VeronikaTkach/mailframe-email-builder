import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'

import { initializeAuth } from '@/shared/lib/initializeAuth'

import { router } from '../routes'
import '../styles/index.css'

// Инициализация аутентификации при запуске приложения (ПОТОМ УБРАТЬ)
initializeAuth()

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<RouterProvider router={router} />
	</React.StrictMode>
)
