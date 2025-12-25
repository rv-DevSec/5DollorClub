import { useState } from 'react'
import { useApp } from '../../context/AppContext'

function AdminSettings() {
  const { state } = useApp()
  const { user } = state
  const [saving, setSaving] = useState(false)

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => setSaving(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900">Settings</h2>
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">General Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Site Name</label>
              <input
                type="text"
                defaultValue="5 Dollar Club"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Contact Email</label>
              <input
                type="email"
                defaultValue="admin@5dollarclub.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Account Information</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-500 mb-1">Name</label>
              <p className="text-sm font-medium text-gray-900">{user?.name}</p>
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1">Email</label>
              <p className="text-sm font-medium text-gray-900">{user?.email}</p>
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1">Role</label>
              <p className="text-sm font-medium text-gray-900 capitalize">{user?.role || 'admin'}</p>
            </div>
            <button className="mt-4 text-sm text-red-600 hover:text-red-700">
              Change Password
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminSettings
