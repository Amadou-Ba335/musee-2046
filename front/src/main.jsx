import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './i18n'
import App from './App.jsx'
import { ReseauProvider } from './context/ReseauContext'
import { ThemeProvider } from './context/ThemeContext'
import { TraverseeProvider } from './context/TraverseeContext'
import { MuseeProvider } from './context/MuseeContext'

// Les "Provider" partagent des informations avec toute l'application :
// réseau → thème → traversée → données du musée.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ReseauProvider>
        <ThemeProvider>
          <TraverseeProvider>
            <MuseeProvider>
              <App />
            </MuseeProvider>
          </TraverseeProvider>
        </ThemeProvider>
      </ReseauProvider>
    </BrowserRouter>
  </StrictMode>,
)
