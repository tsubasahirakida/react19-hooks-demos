import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { setupLogPanel } from './log.ts'

// ログ欄の「0 に戻す」ボタンを使えるようにする（デモ用）
setupLogPanel()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
