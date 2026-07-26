'use client'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main
        className="pt-32 pb-20 min-h-screen bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('/images/MOTEL_3.JPG')", // <-- replace with your image path
        }}
      >
        <div className="bg-white/90 rounded-lg shadow-xl p-8 max-w-lg text-center">
          <h1 className="text-4xl font-bold mb-4">Account Registration</h1>
          <p className="text-gray-700 text-lg">
            Account creation is currently disabled. Please contact the admin for access.
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
