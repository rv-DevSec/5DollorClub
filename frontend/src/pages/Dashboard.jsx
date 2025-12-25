import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import LoadingSpinner from '../components/LoadingSpinner'

function Dashboard() {
  const { state, actions } = useApp()
  const { user, isAuthenticated, isLoading } = state
  const navigate = useNavigate()

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])

  const handleLogout = async () => {
    try {
      await actions.logout()
      navigate('/')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  if (isLoading) {
    return (
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <LoadingSpinner size="lg" color="blue" />
      </section>
    )
  }

  if (!isAuthenticated) {
    return null // Will redirect
  }

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-white shadow-lg rounded-lg p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome back, {user?.name}!</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* User Info Card */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
            <div className="space-y-2">
              <p><span className="font-medium">Name:</span> {user?.name}</p>
              <p><span className="font-medium">Email:</span> {user?.email}</p>
              <p><span className="font-medium">Role:</span> 
                <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                  user?.role === 'admin' 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {user?.role}
                </span>
              </p>
              <p><span className="font-medium">Status:</span> 
                <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                  user?.isActive 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {user?.isActive ? 'Active' : 'Inactive'}
                </span>
              </p>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button 
                onClick={() => navigate('/posts')}
                className="w-full text-left px-4 py-2 bg-white rounded-md hover:bg-gray-50 border border-gray-200"
              >
                📝 View All Posts
              </button>
              <button 
                onClick={() => navigate('/contact')}
                className="w-full text-left px-4 py-2 bg-white rounded-md hover:bg-gray-50 border border-gray-200"
              >
                📧 Contact Support
              </button>
              <button 
                onClick={() => navigate('/pricing')}
                className="w-full text-left px-4 py-2 bg-white rounded-md hover:bg-gray-50 border border-gray-200"
              >
                💰 View Pricing
              </button>
            </div>
          </div>

          {/* Admin Features */}
          {user?.role === 'admin' && (
            <div className="bg-red-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Admin Features</h3>
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  As an admin, you have access to:
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Manage blog posts</li>
                  <li>• View contact submissions</li>
                  <li>• Manage team members</li>
                  <li>• Access admin dashboard</li>
                </ul>
                <Link 
                  to="/admin"
                  className="w-full inline-block px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm text-center"
                >
                  🚀 Admin Panel
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="mt-8 bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="text-sm text-gray-600">
            <p>Account created: {new Date(user?.createdAt).toLocaleDateString()}</p>
            <p>Last updated: {new Date(user?.updatedAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard