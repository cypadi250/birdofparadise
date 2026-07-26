// ============================================
// FILE: components/admin/Sidebar.tsx
// ============================================
'use client'
import {User, Shield, Hotel, Image, MessageSquare, LogOut, Menu, X } from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  activeTab: string
  stats: {
    pendingReservations: number
    unreadMessages: number
  }
  onToggle: () => void
  onTabChange: (tab: string) => void
  onLogout: () => void
}

export default function Sidebar({ isOpen, activeTab, stats, onToggle, onTabChange, onLogout }: SidebarProps) {
  return (
    <aside className={`fixed top-0 left-0 h-full bg-gradient-to-b from-gray-800 to-gray-900 border-r border-gray-700 transition-all duration-300 z-50 ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className="p-6 border-b border-gray-700 flex items-center justify-between">
        {isOpen && <h2 className="text-xl font-bold text-green-400">Admin Panel</h2>}
        <button onClick={onToggle} className="text-gray-400 hover:text-white">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      <nav className="p-4">
        <button
          onClick={() => onTabChange('overview')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${activeTab === 'overview' ? 'bg-green-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
        >
          <Shield size={20} />
          {isOpen && <span>Overview</span>}
        </button>
        
        <button
          onClick={() => onTabChange('reservations')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${activeTab === 'reservations' ? 'bg-green-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
        >
          <Hotel size={20} />
          {isOpen && <span>Reservations</span>}
          {isOpen && stats.pendingReservations > 0 && (
            <span className="ml-auto bg-yellow-500 text-gray-900 text-xs px-2 py-1 rounded-full">{stats.pendingReservations}</span>
          )}
        </button>
        
        <button
          onClick={() => onTabChange('gallery')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${activeTab === 'gallery' ? 'bg-green-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
        >
          <Image size={20} />
          {isOpen && <span>Gallery</span>}
        </button>
        
        <button
          onClick={() => onTabChange('messages')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${activeTab === 'messages' ? 'bg-green-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
        >
          <MessageSquare size={20} />
          {isOpen && <span>Messages</span>}
          {isOpen && stats.unreadMessages > 0 && (
            <span className="ml-auto bg-yellow-500 text-gray-900 text-xs px-2 py-1 rounded-full">{stats.unreadMessages}</span>
          )}
        </button>
        <button
  onClick={() => onTabChange('profile')}
  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
    activeTab === 'profile' ? 'bg-green-600 text-white' : 'text-gray-300 hover:bg-gray-700'
  }`}
>
  <User size={20} />
  {isOpen && <span>Profile</span>}
</button>
        
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg mt-8 text-red-400 hover:bg-red-900/20 transition-all"
        >
          <LogOut size={20} />
          {isOpen && <span>Logout</span>}
        </button>
      </nav>
    </aside>
  )
}