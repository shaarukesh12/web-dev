import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { DarkModeProvider } from './context/DarkModeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import DashboardLayout from './components/DashboardLayout'
import Dashboard from './pages/Dashboard'
import AIGenerator from './pages/AIGenerator'
import Scheduler from './pages/Scheduler'
import Reminders from './pages/Reminders'
import Analytics from './pages/Analytics'
import Profile from './pages/Profile'

function AppRoutes() {
  const { user, loading } = useAuth()
  if (loading) return null
  const isAuthenticated = !!user

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        {isAuthenticated ? (
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="generator" element={<AIGenerator />} />
            <Route path="scheduler" element={<Scheduler />} />
            <Route path="reminders" element={<Reminders />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </Router>
  )
}

function App() {
  return (
    <DarkModeProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </DarkModeProvider>
  )
}

export default App
