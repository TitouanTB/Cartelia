import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Dashboard from '@/pages/Dashboard'
import Avis from '@/pages/Avis'
import Marketing from '@/pages/Marketing'
import Analytics from '@/pages/Analytics'
import QR from '@/pages/QR'
import Settings from '@/pages/Settings'
import Help from '@/pages/Help'
import Onboarding from '@/pages/Onboarding'
import Login from '@/pages/Login'
import MenuPage from '@/pages/public/MenuPage'
import ReviewPage from '@/pages/public/ReviewPage'
import RegisterPage from '@/pages/public/RegisterPage'
import WaitlistPage from '@/pages/public/WaitlistPage'
import { ToastProvider } from '@/components/toast/ToastProvider'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { session, isLoading } = useAuth()

  if (isLoading) {
    return <div className="flex h-screen items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-violet border-t-transparent"></div>
    </div>
  }

  if (!session) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/menu/:id" element={<MenuPage />} />
      <Route path="/review/:id" element={<ReviewPage />} />
      <Route path="/register/:id" element={<RegisterPage />} />
      <Route path="/" element={<WaitlistPage />} />
      
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/app/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="avis" element={<Avis />} />
        <Route path="marketing" element={<Marketing />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="qr" element={<QR />} />
        <Route path="settings" element={<Settings />} />
        <Route path="help" element={<Help />} />
        <Route path="onboarding" element={<Onboarding />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ToastProvider>
          <Router>
            <AppRoutes />
          </Router>
        </ToastProvider>
      </AuthProvider>
    </QueryClientProvider>
  )
}
