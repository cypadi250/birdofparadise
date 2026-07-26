// ============================================
// FILE: components/admin/forms/MessageStatusForm.tsx
// ============================================
interface MessageStatusFormProps {
  formData: any
  onChange: (data: any) => void
}

export default function MessageStatusForm({ formData, onChange }: MessageStatusFormProps) {
  return (
    <div>
      <label className="block text-gray-300 mb-2">Status</label>
      <select
        value={formData.status || 'new'}
        onChange={(e) => onChange({...formData, status: e.target.value})}
        className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
      >
        <option value="new">New</option>
        <option value="read">Read</option>
        <option value="replied">Replied</option>
      </select>
    </div>
  )
}