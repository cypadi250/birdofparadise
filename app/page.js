import Image from 'next/image'
import Link from 'next/link'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import { Bed, Mail, MapPin } from 'lucide-react'
// export const metadata = {
//   title: "Bird of Paradise Motel – Luxury Stay in Kigali",
//   description:
//     "Experience comfort, style, and warm hospitality at Bird of Paradise Motel in Kigali. Enjoy luxurious rooms, beautiful gardens, and exquisite dining.",
//   keywords: [
//     "motel in Kigali",
//     "Bird of Paradise Motel",
//     "Best motels Rwanda",
//     "Luxury rooms Kigali",
//     "Affordable accommodation Kigali",
//     "Hotels near Kigali",
//   ],
//   canonical: "https://birdofparadise.rw",
//   openGraph: {
//     title: "Bird of Paradise Motel – Luxury Stay in Kigali",
//     description:
//       "Enjoy luxury rooms, serene gardens, and amazing dining — your perfect stay in Kigali.",
//     url: "https://birdofparadise.rw",
//     siteName: "Bird of Paradise Motel",
//     images: [
//       {
//         url: "/images/MOTEL_29.JPG",
//         width: 1200,
//         height: 630,
//         alt: "Bird of Paradise Motel Kigali",
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Bird of Paradise Motel – Kigali",
//     description:
//       "Comfort, style, and friendly hospitality at Bird of Paradise Motel.",
//     images: ["/images/MOTEL_29.JPG"],
//   },
// };

export default function HeroSection() {
  const whatsappNumber =process.env.NEXT_PUBLIC_WHATSAPP_NUMBER; // Replace with actual number

  return (
    <>
    <Navbar />
      {/* Hero Section - Added top padding for mobile to account for navbar */}
       <section className="relative min-h-screen overflow-hidden pt-16 md:pt-0">
      {/* Main Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="/images/MOTEL_29.JPG"
          alt="Bird of Paradise Motel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/70"></div>
      </div>

      {/* Content Container */}
      <div className="relative min-h-screen flex flex-col pt-8 md:pt-0">
        {/* Main Hero Content */}
        <div className="flex-1 flex items-center justify-center px-4 py-12 md:py-0">
          <div className="text-center text-white animate-fade-in">
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl pt-6 font-bold mb-4 md:mb-6 drop-shadow-2xl leading-tight">
              Welcome to <span className="text-green-500">Paradise</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 max-w-2xl mx-auto drop-shadow-lg px-4">
              Experience luxury and comfort in the heart of Kigali
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4">
              <a href="/reservations">
                <button className="w-full sm:w-auto bg-green-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-105 font-semibold shadow-xl text-sm md:text-base">
                  Book Now
                </button>
              </a>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-yellow-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-yellow-700 transition-all duration-300 transform hover:scale-105 font-semibold shadow-xl text-sm md:text-base text-center"
              >
                WhatsApp Inquiry
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Image Gallery */}
        <div className="relative pb-6 md:pb-8 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 lg:gap-4">
              {/* Gallery Image 1 */}
              <Link href="#luxury-rooms-section">
                <div className="group relative h-24 sm:h-32 md:h-40 rounded-lg overflow-hidden shadow-2xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:z-10">
                <img 
                  src="/images/MOTEL_28.JPG"
                  alt="Luxury Room"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Bed className="text-white opacity-80 group-hover:opacity-100 transition-opacity" size={24} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-2 md:p-3 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white text-xs md:text-sm font-semibold">Luxury Rooms</p>
                </div>
              </div>
              </Link>
              

              {/* Gallery Image 2 */}
              <div className="group relative h-24 sm:h-32 md:h-40 rounded-lg overflow-hidden shadow-2xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:z-10">
                <img 
                  src="images/MOTEL_57.JPG"
                  alt="Restaurant"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Mail className="text-white opacity-80 group-hover:opacity-100 transition-opacity" size={24} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-2 md:p-3 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white text-xs md:text-sm font-semibold">Dine with Us</p>
                </div>
              </div>

              {/* Gallery Image 3 */}
              <div className="group relative h-24 sm:h-32 md:h-40 rounded-lg overflow-hidden shadow-2xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:z-10 col-span-2 md:col-span-1">
                <img 
                  src="/images/MOTEL_1.JPG"
                  alt="Garden"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <MapPin className="text-white opacity-80 group-hover:opacity-100 transition-opacity" size={24} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-2 md:p-3 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white text-xs md:text-sm font-semibold">Beautiful Gardens</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* Overview Section */}
      <section className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-3 md:mb-4">
            Your Home Away From Home
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Discover the perfect blend of comfort, elegance, and warm hospitality at Bird of Paradise Motel
          </p>
        </div>

       <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          <div className="relative p-6 md:p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden h-56 md:h-64 group">
            <img 
              src="/images/MOTEL_17.JPG" 
              alt="Luxurious Hotel Room"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-50 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-green-500 rounded-full flex items-center justify-center mb-3 md:mb-4">
                <Bed className="text-white" size={24} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 text-white">Luxurious Rooms</h3>
              <p className="text-sm md:text-base text-gray-200">
                Spacious, modern rooms designed for your ultimate comfort and relaxation
              </p>
            </div>
          </div>

          <div className="relative p-6 md:p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden h-56 md:h-64 group">
            <img 
              src="/images/MOTEL_53.JPG" 
              alt="Dine with Us Restaurant"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-50 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-yellow-600 rounded-full flex items-center justify-center mb-3 md:mb-4">
                <Mail className="text-white" size={24} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 text-white">Dine with Us</h3>
              <p className="text-sm md:text-base text-gray-200">
                Experience exquisite cuisine at our restaurant with both local and international dishes
              </p>
            </div>
          </div>

          <div className="relative p-6 md:p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden h-56 md:h-64 group">
            <img 
              src="/images/MOTEL_1.JPG" 
              alt="Beautiful Garden"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-50 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-green-500 rounded-full flex items-center justify-center mb-3 md:mb-4">
                <MapPin className="text-white" size={24} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 text-white">Beautiful Gardens</h3>
              <p className="text-sm md:text-base text-gray-200">
                Relax in our lush gardens and enjoy the serene atmosphere
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms Preview */}
      <section id="luxury-rooms-section" className="bg-gray-50 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12">Our Rooms</h2>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
            <div className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer h-64 md:h-80">
              <img 
                src="images/MOTEL_28.JPG"
                alt="Deluxe Room"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black opacity-50 group-hover:opacity-40 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white text-xl md:text-2xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Deluxe Room
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer h-64 md:h-80">
              <img 
                src="images/MOTEL_28.JPG"
                alt="Suite Room"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white text-xl md:text-2xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Suite Room
                </p>
              </div>
            </div>
          </div>
          <div className="text-center">
            <Link href="/gallery">
            <button className="inline-block bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-gray-800 transition-all duration-300 font-semibold text-sm md:text-base">
              View Full Gallery
            </button>
          </Link>
          </div>
        </div>
      </section>

      {/* Restaurant Preview */}
      <section className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">Exquisite Dining</h2>
            <p className="text-base md:text-lg text-gray-600 mb-4 md:mb-6">
              Indulge in a culinary journey at our restaurant, where we serve both traditional Rwandan cuisine and international favorites. Our chefs use only the freshest ingredients to create memorable dining experiences.
            </p>
            <ul className="space-y-2 md:space-y-3 mb-6 md:mb-8">
              <li className="flex items-center text-sm md:text-base text-gray-700">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Breakfast, Lunch & Dinner
              </li>
              <li className="flex items-center text-sm md:text-base text-gray-700">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Full Bar Service
              </li>
              <li className="flex items-center text-sm md:text-base text-gray-700">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Private Dining Available
              </li>
            </ul>
            <Link href="/reservations">
            <button className="inline-block bg-yellow-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-yellow-700 transition-all duration-300 font-semibold text-sm md:text-base w-full sm:w-auto">
              Make a Reservation
            </button>
          </Link>
          </div>
          <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-xl order-1 md:order-2">
            <img 
              src="images/MOTEL_9.JPG"
              alt="Restaurant"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-green-500 py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
            Ready for an Unforgettable Stay?
          </h2>
          <p className="text-base md:text-xl text-white mb-6 md:mb-8">
            Book your room today and experience the best hospitality in Kigali
          </p>
          <Link href="/reservations">
            <button className="inline-block bg-white text-green-500 px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 font-semibold text-base md:text-lg w-full sm:w-auto">
              Book Now
            </button>
          </Link>
        </div>
      </section>
      <WhatsAppButton/>
      <Footer />
    </>
  );
}