'use client'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import { MapPin, Phone, Mail, Calendar, Send, CheckCircle } from 'lucide-react'

// export const metadata = {
//   title: "Contact – Bird of Paradise Motel",
//   description:
//     "Get in touch with Bird of Paradise Motel. Find our location, contact number, WhatsApp, and email to make reservations or inquiries.",
//   keywords: [
//     "contact Bird of Paradise Motel",
//     "motel Kigali contact",
//     "book room Kigali",
//     "Bird of Paradise Kigali",
//   ],
//   canonical: "https://birdofparadise.rw/contact",
//   openGraph: {
//     title: "Contact – Bird of Paradise Motel",
//     description:
//       "Reach out to Bird of Paradise Motel for reservations, inquiries, or information about our rooms and amenities.",
//     url: "https://birdofparadise.rw/contact",
//     siteName: "Bird of Paradise Motel",
//     images: [
//       {
//         url: "/images/MOTEL_29.JPG",
//         width: 1200,
//         height: 630,
//         alt: "Bird of Paradise Motel Contact",
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Contact – Bird of Paradise Motel",
//     description:
//       "Contact Bird of Paradise Motel in Kigali via phone, email, or WhatsApp for bookings and inquiries.",
//     images: ["/images/MOTEL_29.JPG"],
//   },
// };

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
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
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess(true)
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setSuccess(false), 5000)
      } else {
        setError(data.error || 'Failed to send message')
      }
    } catch (err) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER
  const email = process.env.NEXT_PUBLIC_EMAIL
  const address = process.env.NEXT_PUBLIC_ADDRESS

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
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">Contact Us</h1>
          <p className="text-lg md:text-xl mb-8 text-gray-200">
            Get in touch with us for any inquiries, reservations, or assistance
          </p>
        </div>
      </section>

      <main className="py-20 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
                <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                
                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform flex-shrink-0">
                      <MapPin className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-lg">Address</h3>
                      <p className="text-gray-600">{address || 'KN 4 Ave, Kigali, Rwanda'}</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform flex-shrink-0">
                      <Phone className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-lg">Phone</h3>
                      <a 
                        href={`tel:${phoneNumber || '+250788123456'}`} 
                        className="text-gray-600 hover:text-green-600 transition-colors"
                      >
                        {phoneNumber || '+250 788 123 456'}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform flex-shrink-0">
                      <Mail className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-lg">Email</h3>
                      <a 
                        href={`mailto:${email || 'info@birdofparadise.com'}`} 
                        className="text-gray-600 hover:text-green-600 transition-colors"
                      >
                        {email || 'info@birdofparadise.com'}
                      </a>
                    </div>
                  </div>

                  {/* Opening Hours */}
                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform flex-shrink-0">
                      <Calendar className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-lg">Opening Hours</h3>
                      <p className="text-gray-600">Reception: 24/7</p>
                      <p className="text-gray-600">Restaurant: 6:00 AM - 11:00 PM</p>
                      <p className="text-gray-600">Bar: 10:00 AM - Midnight</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="bg-white rounded-lg shadow-xl overflow-hidden h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127641.77421856885!2d30.0619!3d-1.9536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca4258ed8e797%3A0xe9b7e68e50d0b5e3!2sKigali%2C%20Rwanda!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Bird of Paradise Motel Location"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-xl p-8">
              <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
              
              {success && (
                <div className="bg-green-600 text-white p-4 rounded-lg mb-6 flex items-center animate-slide-up">
                  <CheckCircle className="mr-3 flex-shrink-0" size={24} />
                  <div>
                    <p className="font-semibold">Message sent successfully!</p>
                    <p className="text-sm">We'll respond to you shortly.</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-lg mb-6">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition-all"
                      placeholder="Your Name"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 transition-all resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-all duration-300 font-semibold flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                  >
                    <Send className="mr-2" size={20} />
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    * Required fields. We typically respond within 24 hours.
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-20 bg-white rounded-lg shadow-xl p-8">
            <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-lg mb-2">What are your check-in/check-out times?</h3>
                <p className="text-gray-600">Check-in is at 2:00 PM and check-out is at 12:00 PM. Early check-in or late check-out may be available upon request.</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Do you offer airport transportation?</h3>
                <p className="text-gray-600">Yes, we offer airport pickup and drop-off services. Please contact us in advance to arrange transportation.</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Is parking available?</h3>
                <p className="text-gray-600">Yes, we offer free secure parking for all our guests.</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Do you have Wi-Fi?</h3>
                <p className="text-gray-600">Yes, complimentary high-speed Wi-Fi is available throughout the property.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}