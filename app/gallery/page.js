'use client'
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import Lightbox from '../components/Lightbox'
// export const metadata = {
//   title: "Gallery – Bird of Paradise Motel",
//   description:
//     "Explore the Bird of Paradise Motel gallery. See our luxurious rooms, beautiful gardens, and restaurant spaces through stunning images.",
//   keywords: [
//     "motel gallery Kigali",
//     "Bird of Paradise photos",
//     "luxury rooms Rwanda",
//     "Bird of Paradise Motel images",
//   ],
//   canonical: "https://birdofparadise.rw/gallery",
//   openGraph: {
//     title: "Gallery – Bird of Paradise Motel",
//     description:
//       "Take a visual tour of Bird of Paradise Motel's rooms, gardens, and restaurant.",
//     url: "https://birdofparadise.rw/gallery",
//     siteName: "Bird of Paradise Motel",
//     images: [
//       {
//         url: "/images/MOTEL_29.JPG",
//         width: 1200,
//         height: 630,
//         alt: "Bird of Paradise Motel Gallery",
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Gallery – Bird of Paradise Motel",
//     description:
//       "See our rooms, gardens, and restaurant at Bird of Paradise Motel in Kigali.",
//     images: ["/images/MOTEL_29.JPG"],
//   },
// };

export default function Gallery() {
  const [galleryFilter, setGalleryFilter] = useState('all')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)
  const [images, setImages] = useState([])

  // Sample images - replace with API call
  // const galleryImages = [
  //   { url: '/images/MOTEL_28.JPG', category: 'rooms', caption: 'Deluxe Room' },
  //   { url: '/images/MOTEL_24.JPG', category: 'rooms', caption: 'Suite Room' },
  //   { url: '/images/MOTEL_25.JPG', category: 'rooms', caption: 'Standard Room' },
  //   { url: '/images/MOTEL_26.JPG', category: 'rooms', caption: 'Executive Suite' },
  //   { url: '/images/MOTEL_53.JPG', category: 'restaurant', caption: 'Main Restaurant' },
  //   { url: '/images/MOTEL_51.JPG', category: 'restaurant', caption: 'Dine with Us' },
  //   { url: '/images/MOTEL_8.JPG', category: 'restaurant', caption: 'Breakfast Area' },
  //   { url: '/images/MOTEL_9.JPG', category: 'bar', caption: 'Cocktail Bar' },
  //   { url: '/images/MOTEL_48.JPG', category: 'bar', caption: 'Bar Lounge' },
  //   { url: '/images/MOTEL_45.JPG', category: 'garden', caption: 'Garden View' },
  
  //   { url: '/images/MOTEL_3.JPG', category: 'garden', caption: 'Outdoor Seating' },
  //   { url: '/images/MOTEL_2.JPG', category: 'exterior', caption: 'Motel Exterior' },
  //   { url: '/images/MOTEL_1.JPG', category: 'exterior', caption: 'Main Entrance' },
  // ]

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch('/api/gallery')
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }
        const data = await res.json()
        setImages(data.data)
      } catch (err) {
        console.error('Failed to fetch images:', err)
        setError(err.message)
      }
    }

    fetchImages()
  }, [])


  const filteredImages = galleryFilter === 'all' 
    ? images 
    : images.filter(img => img.category === galleryFilter)

  const openLightbox = (index) => {
    setCurrentImage(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
  }

  const nextImage = () => {
    setCurrentImage((currentImage + 1) % filteredImages.length)
  }

  const prevImage = () => {
    setCurrentImage((currentImage - 1 + filteredImages.length) % filteredImages.length)
  }

  return (
    <>
      <Navbar />
      
      {/* Hero Section with Background Banner */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/MOTEL_5.JPG')`,
          }}
        ></div>
        {/* <div className="absolute inset-0 bg-black opacity-40"></div> */}
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">Gallery</h1>
          <p className="text-lg md:text-xl mb-8 text-gray-200">
            Explore our beautiful facilities, from luxurious rooms to stunning outdoor spaces
          </p>
        </div>
      </section>

      <main className="py-20 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['all', 'rooms', 'restaurant', 'bar', 'garden', 'exterior'].map((filter) => (
              <button
                key={filter}
                onClick={() => setGalleryFilter(filter)}
                className={`px-6 py-3 rounded-full capitalize transition-all duration-300 font-medium ${
                  galleryFilter === filter
                    ? 'bg-green-600 text-white shadow-lg transform scale-105'
                    : 'bg-white text-black hover:bg-yellow-500 hover:text-white shadow'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((img, idx) => (
              <div
                key={idx}
                onClick={() => openLightbox(idx)}
                className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group h-64"
              >
                <img
                  src={img.imageUrl}
                  alt={img.caption}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-lg font-semibold">
                      {img.caption}
                    </p>
                    <p className="text-gray-300 text-sm capitalize">
                      {img.category}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-xl">No images found in this category.</p>
            </div>
          )}
        </div>

        {/* Lightbox */}
        {lightboxOpen && (
          <Lightbox
            images={filteredImages}
            currentIndex={currentImage}
            onClose={closeLightbox}
            onNext={nextImage}
            onPrev={prevImage}
          />
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}