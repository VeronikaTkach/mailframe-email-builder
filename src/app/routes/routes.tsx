import { createBrowserRouter, redirect } from 'react-router-dom'

import { ROUTES } from '@/shared/constants'

import { AppLayout } from '../layouts'
import { CanvasSettingsProvider, ThemeProvider } from '../providers'

import { EditorPage } from '@/pages/editor.page'
import { TemplatesPage } from '@/pages/templates.page'

export const router = createBrowserRouter([
	{
		element: (
			<ThemeProvider>
				<CanvasSettingsProvider>
					<AppLayout />
				</CanvasSettingsProvider>
			</ThemeProvider>
		),
		children: [
			{
				path: ROUTES.TEMPLATES,
				element: <TemplatesPage />
			},
			{
				path: ROUTES.TEMPLATE,
				element: <EditorPage />
			}
		]
	},
	{
		path: '*',
		loader: () => {
			return redirect(ROUTES.TEMPLATES)
		}
	}
])
