import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
// import { AdminContext } from './components/context/AdminContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>

       <App />

 
  </StrictMode>,
)
