import { useState } from 'react'

function AdminUsers() {
  const [searchQuery, setSearchQuery] = useState('')

  const mockUsers = [
    { id: 1, name: 'Admin User', email: 'admin@5dollarclub.com', role: 'admin', status: 'active' },
    { id: 2, name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Users</h2>
          <p className="text-sm text-gray-500 mt-1">{mockUsers.length} users</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        {mockUsers.map((user) => (
          <div key={user.id} className="p-5 border-b border-gray-200 last:border-0 hover:bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-indigo-600">{user.name.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{user.name}</h3>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  user.role === 'admin' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                }`}>
                  {user.role}
                </span>
                <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">✏️</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminUsers
