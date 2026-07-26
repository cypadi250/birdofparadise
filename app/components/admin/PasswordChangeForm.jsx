"use client";

export default function PasswordChangeForm({ formData, onChange }) {
  return (
    <div className="space-y-4">

      <div>
        <label className="block text-gray-300 mb-1">Current Password</label>
        <input
          type="password"
          value={formData.currentPassword || ""}
          onChange={(e) =>
            onChange({ ...formData, currentPassword: e.target.value })
          }
          className="w-full p-2 bg-gray-700 rounded text-white"
        />
      </div>

      <div>
        <label className="block text-gray-300 mb-1">New Password</label>
        <input
          type="password"
          value={formData.newPassword || ""}
          onChange={(e) =>
            onChange({ ...formData, newPassword: e.target.value })
          }
          className="w-full p-2 bg-gray-700 rounded text-white"
        />
      </div>

      <div>
        <label className="block text-gray-300 mb-1">Confirm New Password</label>
        <input
          type="password"
          value={formData.confirmPassword || ""}
          onChange={(e) =>
            onChange({ ...formData, confirmPassword: e.target.value })
          }
          className="w-full p-2 bg-gray-700 rounded text-white"
        />
      </div>
    </div>
  );
}
