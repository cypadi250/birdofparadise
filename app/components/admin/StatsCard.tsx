// ============================================
// FILE: components/admin/StatsCard.tsx
// ============================================
interface StatsCardProps {
  title: string
  value: number
  subtitle: string
  color: 'green' | 'yellow' | 'blue' | 'purple'
}

export default function StatsCard({ title, value, subtitle, color }: StatsCardProps) {
  const gradients = {
    green: 'from-green-600 to-green-700',
    yellow: 'from-yellow-500 to-yellow-600',
    blue: 'from-blue-600 to-blue-700',
    purple: 'from-purple-600 to-purple-700'
  }

  return (
    <div className={`bg-gradient-to-br ${gradients[color]} rounded-xl p-6 shadow-lg`}>
      <h3 className="text-white/80 text-sm font-semibold mb-2">{title}</h3>
      <p className="text-4xl font-bold text-white">{value}</p>
      <p className="text-xs text-white/60 mt-2">{subtitle}</p>
    </div>
  )
}
