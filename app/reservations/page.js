'use client'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import { Calendar, Users, Bed, CheckCircle } from 'lucide-react'

export default function Reservations() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    roomType: '',
    guests: 1,
    checkIn: '',
    checkOut: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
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
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess(true)
        setFormData({
          fullName: '',
          email: '',
          phoneNumber: '',
          roomType: '',
          guests: 1,
          checkIn: '',
          checkOut: '',
        })
        setTimeout(() => setSuccess(false), 5000)
      } else {
        setError(data.error || 'Failed to submit reservation')
      }
    } catch (err) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const sendWhatsApp = () => {
    const message = `Hello! I'd like to make a reservation:\n\nName: ${formData.fullName}\nEmail: ${formData.email}\nCheck-in: ${formData.checkIn}\nCheck-out: ${formData.checkOut}\nRoom Type: ${formData.roomType}\nGuests: ${formData.guests}`
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <>
      <Navbar />
      
      {/* Hero Section with Background Banner */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/images/MOTEL_1.JPG)',
          }}
        ></div>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">Make a Reservation</h1>
          <p className="text-lg md:text-xl mb-8 text-gray-200">
            Book your perfect stay at Bird of Paradise Motel
          </p>
        </div>
      </section>

      <main className="py-20 min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          
          {success && (
            <div className="bg-green-600 text-white p-6 rounded-lg mb-8 flex items-center animate-slide-up">
              <CheckCircle className="mr-3" size={24} />
              <div>
                <p className="font-semibold">Reservation submitted successfully!</p>
                <p className="text-sm">We will contact you shortly to confirm your booking.</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-lg mb-8">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl p-8">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green transition-all"
                  placeholder="John Doe"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green transition-all"
                  placeholder="john@example.com"
                />
              </div>
              {/* Phone Number */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Phone Number *
                </label>
                <input
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green transition-all"
                  placeholder="john@example.com"
                />
              </div>

              {/* Check-in Date */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  <Calendar className="inline mr-2" size={16} />
                  Check-in Date *
                </label>
                <input
                  type="date"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleInputChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green transition-all"
                />
              </div>

              {/* Check-out Date */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  <Calendar className="inline mr-2" size={16} />
                  Check-out Date *
                </label>
                <input
                  type="date"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleInputChange}
                  required
                  min={formData.checkIn || new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green transition-all"
                />
              </div>

              {/* Room Type */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  <Bed className="inline mr-2" size={16} />
                  Room Type *
                </label>
                <select
                  name="roomType"
                  value={formData.roomType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green transition-all"
                >
                  <option value="">Select Room Type</option>
                  <option value="standard">Standard Room</option>
                  <option value="deluxe">Deluxe Room</option>
                  <option value="suite">Suite</option>
                  <option value="family">Family Room</option>
                </select>
              </div>

              {/* Number of Guests */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  <Users className="inline mr-2" size={16} />
                  Number of Guests *
                </label>
                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleInputChange}
                  min="1"
                  max="10"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green transition-all"
                />
              </div>
            </div>

            {/* Room Details Info */}
            <div className="mt-8 bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-4">Room Details</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <p><strong>Standard Room:</strong> Perfect for solo travelers or couples</p>
                  <p><strong>Deluxe Room:</strong> Extra space with premium amenities</p>
                </div>
                <div>
                  <p><strong>Suite:</strong> Luxurious suite with separate living area</p>
                  <p><strong>Family Room:</strong> Spacious room for families</p>
                </div>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-accent-green bg-[#e0bc47] text-white px-8 py-4 rounded-lg hover:bg-[#1ed760] transition-all duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              >
                {loading ? 'Submitting...' : 'Submit Reservation'}
              </button>
              <button
                type="button"
                onClick={sendWhatsApp}
                className="flex-1 bg-accent-gold bg-[#1ed760] text-white px-8 py-4 rounded-lg hover:bg-[#e0bc47] transition-all duration-300 font-semibold transform hover:scale-105"
              >
                Send via WhatsApp
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-6 text-center">
              * Required fields. We'll contact you within 24 hours to confirm your reservation.
            </p>
          </form>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}