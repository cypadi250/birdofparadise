'use client'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

export default function Lightbox({ images, currentIndex, onClose, onNext, onPrev }) {
  if (!images || images.length === 0) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
        aria-label="Close lightbox"
      >
        <X size={32} />
      </button>

      {/* Previous Button */}
      <button
        onClick={onPrev}
        className="absolute left-4 text-white hover:text-gray-300 transition-colors"
        aria-label="Previous image"
      >
        <ChevronLeft size={48} />
      </button>

      {/* Image */}
      <div className="relative w-full h-full flex items-center justify-center">
        <img
          src={images[currentIndex].imageUrl || images[currentIndex].url}
          alt={images[currentIndex].caption || `Image ${currentIndex + 1}`}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      {/* Next Button */}
      <button
        onClick={onNext}
        className="absolute right-4 text-white hover:text-gray-300 transition-colors"
        aria-label="Next image"
      >
        <ChevronRight size={48} />
      </button>

      {/* Caption */}
      {images[currentIndex].caption && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-xl bg-black bg-opacity-50 px-6 py-3 rounded-lg">
          {images[currentIndex].caption}
        </div>
      )}

      {/* Counter */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-white text-lg">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  )
}