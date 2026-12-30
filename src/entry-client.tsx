import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/montserrat'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Em produção o HTML já vem pré-renderizado; no `vite dev` o root está vazio.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
