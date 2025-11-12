import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import SkillCalculator from './pages/SkillCalculator'
import Home from './pages/Home'
import './index.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/skill-calculator",
    element: <SkillCalculator />,
  },
])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)
