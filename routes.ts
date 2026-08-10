import { createBrowserRouter } from 'react-router'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import ChallengeDay from './pages/ChallengeDay'

export const router = createBrowserRouter([
  { path: '/', Component: Landing },
  { path: '/dashboard', Component: Dashboard },
  { path: '/day/:id', Component: ChallengeDay },
])
