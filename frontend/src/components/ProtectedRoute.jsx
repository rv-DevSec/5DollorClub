import { Navigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import LoadingSpinner from './LoadingSpinner'

function ProtectedRoute({ children }) {
  const { state } = useApp()
  const { isAuthenticated, isLoading } = state
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" color="blue" />
      </div>
    )
  }

  if (!isAuthenticated) {
    // Redirect to login page with return url
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

export default ProtectedRoute
