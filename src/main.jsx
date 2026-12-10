import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/shop.css'
import './styles/pages.css'
import { App } from './App'

createRoot(document.getElementById('app')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
