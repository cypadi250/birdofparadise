// ============================================
// FILE: components/admin/GalleryTab.tsx
// ============================================
import { Plus } from 'lucide-react'

interface GalleryImage {
  _id: string
  imageUrl: string
  caption: string
  category: string
}

interface GalleryTabProps {
  images: GalleryImage[]
  onAdd: () => void
  onEdit: (image: GalleryImage) => void
  onDelete: (id: string) => void
}

export default function GalleryTab({ images, onAdd, onEdit, onDelete }: GalleryTabProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Gallery Management</h2>
        <button
          onClick={onAdd}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all"
        >
          <Plus size={20} />
          Add Image
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image) => (
          <div key={image._id} className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
            <img src={image.imageUrl} alt={image.caption} className="w-full h-48 object-cover" />
            <div className="p-4">
              <p className="text-white font-semibold mb-2">{image.caption || 'No caption'}</p>
              <p className="text-gray-400 text-sm mb-4 capitalize">{image.category}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(image)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm transition-all"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(image._id)}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg text-sm transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
