"use client";

export default function ProfileTab({ user, onEdit, onPasswordChange }) {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold text-white mb-4">Profile</h2>

      <div className="space-y-3 text-gray-300">
        <p><span className="font-semibold">Name:</span> {user.name}</p>
        <p><span className="font-semibold">Email:</span> {user.email}</p>
      </div>

      <div className="flex gap-4 mt-6">
        <button
          onClick={() => onEdit(user)}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition"
        >
          Edit Profile
        </button>

        <button
          onClick={onPasswordChange}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
        >
          Change Password
        </button>
      </div>
    </div>
  );
}
