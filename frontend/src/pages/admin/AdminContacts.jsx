import { useState } from 'react'

function AdminContacts() {
  const [searchQuery, setSearchQuery] = useState('')

  const mockContacts = [
    { id: 1, name: 'John Doe', email: 'john@example.com', subject: 'Website Issue', status: 'new' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', subject: 'Service Inquiry', status: 'read' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Contact Messages</h2>
          <p className="text-sm text-gray-500 mt-1">{mockContacts.length} messages</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <input
          type="text"
          placeholder="Search messages..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        {mockContacts.map((contact) => (
          <div key={contact.id} className="p-5 border-b border-gray-200 last:border-0 hover:bg-gray-50">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{contact.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{contact.email}</p>
                <p className="text-sm text-gray-600 mt-2">{contact.subject}</p>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">👁️</button>
                <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg">📧</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminContacts
