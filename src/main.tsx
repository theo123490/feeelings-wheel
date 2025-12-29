import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Wheel from './Wheel/Wheel.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className='app'>
      <Wheel />
    </div>
  </StrictMode>,
)
