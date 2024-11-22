import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LoginWithUsernameAndPassword from '../pages/login-page.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LoginWithUsernameAndPassword />
  </StrictMode>,
)
