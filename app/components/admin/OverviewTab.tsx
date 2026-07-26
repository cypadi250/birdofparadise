
// ============================================
// FILE: components/admin/OverviewTab.tsx
// ============================================
import StatsCard from './StatsCard'
interface OverviewTabProps {
  stats: {
    totalReservations: number
    pendingReservations: number
    galleryImages: number
    unreadMessages: number
  }
  onTabChange: (tab: string) => void
}

export default function OverviewTab({ stats, onTabChange }: OverviewTabProps) {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard title="Total Reservations" value={stats.totalReservations} subtitle="All time bookings" color="green" />
        <StatsCard title="Pending" value={stats.pendingReservations} subtitle="Awaiting approval" color="yellow" />
        <StatsCard title="Gallery Images" value={stats.galleryImages} subtitle="Active images" color="blue" />
        <StatsCard title="New Messages" value={stats.unreadMessages} subtitle="Unread inquiries" color="purple" />
      </div>

      <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <button
            onClick={() => onTabChange('reservations')}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-lg transition-all font-semibold"
          >
            Manage Reservations
          </button>
          <button
            onClick={() => onTabChange('gallery')}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-4 rounded-lg transition-all font-semibold"
          >
            Update Gallery
          </button>
          <button
            onClick={() => onTabChange('messages')}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-4 rounded-lg transition-all font-semibold"
          >
            View Messages
          </button>
        </div>
      </div>
    </div>
  )
}
