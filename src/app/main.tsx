import React from 'react'
import ReactDOM from 'react-dom/client'
import EditorPage from '../pages/EditorPage'
import { ThemeProvider } from './providers/ThemeProvider'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <EditorPage />
    </ThemeProvider>
  </React.StrictMode>
)
