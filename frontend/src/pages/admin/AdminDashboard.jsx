import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import LoadingSpinner from '../../components/LoadingSpinner'

function AdminDashboard() {
  const { state, actions } = useApp()
  const { posts, teamMembers, isLoading } = state
  const [stats, setStats] = useState({
    totalPosts: 0,
    publishedPosts: 0,
    totalTeamMembers: 0
  })

  useEffect(() => {
    const fetchStats = async () => {
      if (posts.length === 0) await actions.fetchPosts()
      if (teamMembers.length === 0) await actions.fetchTeamMembers()

      setStats({
        totalPosts: posts.length,
        publishedPosts: posts.filter(post => post.isPublished).length,
        totalTeamMembers: teamMembers.length
      })
    }

    fetchStats()
  }, [posts, teamMembers])

  const statCards = [
    {
      title: 'Total Posts',
      value: stats.totalPosts,
      icon: '📝',
      color: 'from-blue-500 to-blue-600',
      link: '/admin/posts'
    },
    {
      title: 'Published',
      value: stats.publishedPosts,
      icon: '✅',
      color: 'from-green-500 to-green-600',
      link: '/admin/posts'
    },
    {
      title: 'Team Members',
      value: stats.totalTeamMembers,
      icon: '👥',
      color: 'from-purple-500 to-purple-600',
      link: '/admin/team'
    }
  ]

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" color="blue" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
            <Link
            key={index}
            to={stat.link}
            className={`group relative overflow-hidden rounded-xl bg-gradient-to-br ${stat.color} p-6 text-white shadow-lg hover:shadow-xl transition-shadow`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90"> {stat.title}</p>
                <p className="text-3xl font-bold mt-1">{stat.value}</p>
              </div>
              <div className="text-5xl opacity-50">{stat.icon}</div>
            </div>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/admin/posts"
          className="bg-white rounded-lg p-5 border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">📝</span>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Posts</p>
              <p className="text-xs text-gray-500">Manage content</p>
            </div>
          </div>
        </Link>
        
        <Link
          to="/admin/team"
          className="bg-white rounded-lg p-5 border border-gray-200 hover:border-purple-500 hover:shadow-md transition-all"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">👥</span>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Team</p>
              <p className="text-xs text-gray-500">Members</p>
            </div>
          </div>
        </Link>
        
        <Link
          to="/admin/contacts"
          className="bg-white rounded-lg p-5 border border-gray-200 hover:border-green-500 hover:shadow-md transition-all"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">📧</span>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Messages</p>
              <p className="text-xs text-gray-500">Contact forms</p>
            </div>
          </div>
        </Link>
        
        <Link
          to="/admin/settings"
          className="bg-white rounded-lg p-5 border border-gray-200 hover:border-gray-500 hover:shadow-md transition-all"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">⚙️</span>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Settings</p>
              <p className="text-xs text-gray-500">Configure</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Posts */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-5 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Posts</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {posts.slice(0, 5).map((post) => (
            <Link
              key={post._id}
              to={`/posts/${post._id}`}
              className="block p-5 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{post.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(post.createdAt).toLocaleDateString()} • {post.author?.name || 'Admin'}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  {post.isPublished ? (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Published</span>
                  ) : (
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Draft</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="p-5 border-t border-gray-200">
          <Link to="/admin/posts" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View all posts →
          </Link>
        </div>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">🟢</span>
            </div>
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <p className="font-semibold text-gray-900">Online</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">👤</span>
            </div>
            <div>
              <p className="text-sm text-gray-500">Logged in as</p>
              <p className="font-semibold text-gray-900">{state.user?.name}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">🔑</span>
            </div>
            <div>
              <p className="text-sm text-gray-500">Role</p>
              <p className="font-semibold text-gray-900 capitalize">{state.user?.role || 'Admin'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
