import { createBrowserRouter, redirect } from 'react-router-dom'

import { ROUTES } from '@/shared/constants'

import { AppLayout } from '../layouts'
import { CanvasSettingsProvider, ThemeProvider } from '../providers'

import { getTemplate } from '@/entities/EditorTemplate'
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
				element: <EditorPage />,
				loader: async ({ params }) => {
					try {
						const templateId = params.templateId
						if (!templateId) {
							return redirect(ROUTES.TEMPLATES)
						}

						const template = await getTemplate(templateId)
						return { template }
					} catch {
						return redirect(ROUTES.TEMPLATES)
					}
				}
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
