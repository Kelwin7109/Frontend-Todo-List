import { AuthenticatedLayout } from '../components/AuthenticatedLayout'
import { NotFoundPage } from '../components/NotFoundPage'
import { PublicLayout } from '../components/PublicLayout'
import { RouteErrorBoundary } from '../components/RouteErrorboundary'

import { About } from '../pages/About'
import { AnalyticsPage } from '../pages/AnalyticsPage'
import { DashboardPage } from '../pages/DashboardPage'
import { LandingPage } from '../pages/LandingPage'
import { LoginPage } from '../pages/LoginPage'
import { RecuperarSenhaPage } from '../pages/RecuperarSenhaPage'
import { RedefinirSenhaPage } from '../pages/RedefinirSenhaPage'
import { RegisterPage } from '../pages/RegisterPage'
import { TasksPage } from '../pages/TasksPage'

import { RequireAuth } from './guards/RequireAuth'

const routeConfig = [
  {
    element: <PublicLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/about', element: <About /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/reset-password', element: <RecuperarSenhaPage /> },
      { path: '/redefinir-senha', element: <RedefinirSenhaPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    element: <RequireAuth />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        element: <AuthenticatedLayout />,
        children: [
          { path: '/dashboard', element: <DashboardPage /> },
          { path: '/tasks', element: <TasksPage /> },
          { path: '/analytics', element: <AnalyticsPage /> },
        ],
      },
    ],
  },
]

export { routeConfig }
