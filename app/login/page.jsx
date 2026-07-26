'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Mail, Lock, LogIn } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        credentials: 'include',
      })

      const data = await res.json()

      if (res.ok && data.success) {
        localStorage.setItem('user', JSON.stringify(data.user))
        localStorage.setItem('token', data.token)
        await new Promise(resolve => setTimeout(resolve, 500))
        window.location.href = '/admin'
      } else {
        setError(data.error || 'Login failed. Please try again.')
        setLoading(false)
      }
    } catch (err) {
      setError('Network error. Please check your connection and try again.')
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      {/* Background Image */}
      <main
        className="pt-32 pb-20 min-h-screen bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: "url('/images/MOTEL_3.JPG')" }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative max-w-md mx-auto px-4">
          <div className="text-center mb-8 text-white">
            <h1 className="text-4xl font-extrabold mb-2 drop-shadow-lg">Welcome Back</h1>
            <p className="text-gray-200">Login to your account</p>
          </div>

          <div className="bg-black/40 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl p-8 text-white">
            {error && (
              <div className="bg-red-600/20 border border-red-400 text-red-300 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-200">
                  <Mail className="inline mr-2" size={16} /> Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-black/30 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-white placeholder-gray-400"
                  placeholder="your@email.com"
                  disabled={loading}
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-200">
                  <Lock className="inline mr-2" size={16} /> Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  minLength={6}
                  className="w-full px-4 py-3 bg-black/30 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 text-white placeholder-gray-400"
                  placeholder="••••••••"
                  disabled={loading}
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-500 via-blue-500 to-yellow-500 text-black font-bold px-8 py-4 rounded-lg shadow-md hover:opacity-90 transition-all duration-300 flex items-center justify-center disabled:opacity-50 transform hover:scale-105"
              >
                <LogIn className="mr-2" size={20} />
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            {/* Register */}
            <div className="mt-6 text-center text-gray-300">
              <p>
                Don't have an account?{' '}
                <Link href="/register" className="text-green-400 font-semibold hover:underline">
                  Register here
                </Link>
              </p>
            </div>

            {/* Forgot Password */}
            <div className="mt-4 text-center">
              <Link href="/forgot-password" className="text-sm text-gray-400 hover:text-green-400">
                Forgot your password?
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
