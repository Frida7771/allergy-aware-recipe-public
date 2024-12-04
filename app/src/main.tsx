import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './models/i18n.ts'; // Import the i18n configuration


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
