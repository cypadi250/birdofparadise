// ============================================
// FILE: components/admin/MessagesTab.tsx
// ============================================
interface ContactMessage {
  _id: string
  name: string
  email: string
  message: string
  status: 'new' | 'read' | 'replied'
  createdAt: string
}

interface MessagesTabProps {
  messages: ContactMessage[]
  onUpdateStatus: (message: ContactMessage) => void
  onDelete: (id: string) => void
}

export default function MessagesTab({ messages, onUpdateStatus, onDelete }: MessagesTabProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Contact Messages</h2>

      <div className="space-y-4">
        {messages.map((message) => (
          <div key={message._id} className="bg-gray-800 rounded-xl border border-gray-700 p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-white font-bold text-lg">{message.name}</h3>
                <p className="text-gray-400 text-sm">{message.email}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                message.status === 'new' ? 'bg-yellow-600 text-white' :
                message.status === 'read' ? 'bg-blue-600 text-white' :
                'bg-green-600 text-white'
              }`}>
                {message.status}
              </span>
            </div>
            <p className="text-gray-300 mb-4">{message.message}</p>
            <div className="flex gap-2">
              <button
                onClick={() => onUpdateStatus(message)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-all"
              >
                Update Status
              </button>
              <button
                onClick={() => onDelete(message._id)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition-all"
              >
                Delete
              </button>
            </div>
            <p className="text-gray-500 text-xs mt-4">{new Date(message.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  )
}