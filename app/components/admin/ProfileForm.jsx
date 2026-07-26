"use client";

export default function ProfileForm({ formData, onChange }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-gray-300 mb-1">Name</label>
        <input
          type="text"
          value={formData.name || ""}
          onChange={(e) => onChange({ ...formData, name: e.target.value })}
          className="w-full p-2 rounded bg-gray-700 text-white"
        />
      </div>

      <div>
        <label className="block text-gray-300 mb-1">Email</label>
        <input
          type="email"
          value={formData.email || ""}
          onChange={(e) => onChange({ ...formData, email: e.target.value })}
          className="w-full p-2 rounded bg-gray-700 text-white"
        />
      </div>
    </div>
  );
}
