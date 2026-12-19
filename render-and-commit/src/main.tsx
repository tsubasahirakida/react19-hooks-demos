import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { highlightDomChanges } from './highlightDomChanges.ts'

const rootElement = document.getElementById('root')!

// DOM の変化を光らせる（デモ用）
highlightDomChanges(rootElement)

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
