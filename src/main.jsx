import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './i18n'
import './index.css'
import App from './App.jsx'
import Manifesto from './pages/Manifesto.jsx'
import Legal from './pages/Legal.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/manifesto" element={<Manifesto />} />
        <Route path="/legal" element={<Legal />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
