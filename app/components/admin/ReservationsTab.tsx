// ============================================
// FILE: components/admin/ReservationsTab.tsx
// ============================================
import { Plus, Edit, Trash2 } from 'lucide-react'

interface Reservation {
  _id: string
  fullName: string
  email: string
  phoneNumber: string
  roomType: string
  checkIn: string
  checkOut: string
  status: 'pending' | 'confirmed' | 'cancelled'
}

interface ReservationsTabProps {
  reservations: Reservation[]
  onAdd: () => void
  onEdit: (reservation: Reservation) => void
  onDelete: (id: string) => void
}

export default function ReservationsTab({ reservations, onAdd, onEdit, onDelete }: ReservationsTabProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Reservations Management</h2>
        <button
          onClick={onAdd}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all"
        >
          <Plus size={20} />
          Add Reservation
        </button>
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Guest</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Email</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Contact</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Room Type</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Check-in</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Check-out</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {reservations.map((reservation) => (
                <tr key={reservation._id} className="hover:bg-gray-700/50 transition-colors">
                  <td className="px-6 py-4 text-white">{reservation.fullName}</td>
                  <td className="px-6 py-4 text-gray-300">{reservation.email}</td>
                  <td className="px-6 py-4 text-gray-300">{reservation.phoneNumber}</td>
                  <td className="px-6 py-4 text-gray-300 capitalize">{reservation.roomType}</td>
                  <td className="px-6 py-4 text-gray-300">{new Date(reservation.checkIn).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-gray-300">{new Date(reservation.checkOut).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      reservation.status === 'confirmed' ? 'bg-green-600 text-white' :
                      reservation.status === 'pending' ? 'bg-yellow-600 text-white' :
                      'bg-red-600 text-white'
                    }`}>
                      {reservation.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => onEdit(reservation)}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => onDelete(reservation._id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}