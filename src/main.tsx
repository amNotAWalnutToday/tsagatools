import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import SkillCalculator from './pages/SkillCalculator'
import './index.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <SkillCalculator />,
  },
  {

  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
