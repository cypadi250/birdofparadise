// ============================================
// FILE: components/admin/forms/ReservationForm.tsx
// ============================================
interface ReservationFormProps {
  formData: any
  onChange: (data: any) => void
}

export default function ReservationForm({ formData, onChange }: ReservationFormProps) {
  return (
    <>
      <div>
        <label className="block text-gray-300 mb-2">Full Name</label>
        <input
          type="text"
          value={formData.fullName || ''}
          onChange={(e) => onChange({...formData, fullName: e.target.value})}
          className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-gray-300 mb-2">Email</label>
        <input
          type="email"
          value={formData.email || ''}
          onChange={(e) => onChange({...formData, email: e.target.value})}
          className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-gray-300 mb-2">Room Type</label>
        <select
          value={formData.roomType || 'standard'}
          onChange={(e) => onChange({...formData, roomType: e.target.value})}
          className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
        >
          <option value="standard">Standard</option>
          <option value="deluxe">Deluxe</option>
          <option value="suite">Suite</option>
          <option value="family">Family</option>
        </select>
      </div>
      <div>
        <label className="block text-gray-300 mb-2">Guests</label>
        <input
          type="number"
          value={formData.guests || 1}
          onChange={(e) => onChange({...formData, guests: parseInt(e.target.value)})}
          min="1"
          max="10"
          className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-gray-300 mb-2">Check-in Date</label>
        <input
          type="date"
          value={formData.checkIn?.split('T')[0] || ''}
          onChange={(e) => onChange({...formData, checkIn: e.target.value})}
          className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-gray-300 mb-2">Check-out Date</label>
        <input
          type="date"
          value={formData.checkOut?.split('T')[0] || ''}
          onChange={(e) => onChange({...formData, checkOut: e.target.value})}
          className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-gray-300 mb-2">Status</label>
        <select
          value={formData.status || 'pending'}
          onChange={(e) => onChange({...formData, status: e.target.value})}
          className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
        >
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
    </>
  )
}