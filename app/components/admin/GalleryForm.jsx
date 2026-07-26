// ============================================
// FILE: components/admin/GalleryForm.jsx
// ============================================
import { useState, useEffect } from 'react';
import { Upload, X, Loader, RefreshCw } from 'lucide-react';

export default function GalleryForm({ formData, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [previewUrl, setPreviewUrl] = useState(formData.imageUrl || '');
  const [originalUrl, setOriginalUrl] = useState(formData.imageUrl || '');

  // Update preview when formData changes (for edit mode)
  useEffect(() => {
    setPreviewUrl(formData.imageUrl || '');
    setOriginalUrl(formData.imageUrl || '');
  }, [formData.imageUrl]);

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select an image file');
      return;
    }

    // Validate file size (max 4.5MB for Vercel Blob free tier)
    if (file.size > 4.5 * 1024 * 1024) {
      setUploadError('Image size must be less than 4.5MB');
      return;
    }

    setUploadError('');
    setUploading(true);

    try {
      // If replacing an existing image, we'll delete the old one when saving
      // No need to delete here as the parent component handles it

      // Create FormData
      const formDataUpload = new FormData();
      formDataUpload.append('file', file);

      // Upload to your API endpoint (which will handle Vercel Blob upload)
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formDataUpload,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Upload failed');
      }

      const data = await response.json();
      
      // Update form with the Vercel Blob URL
      onChange({ ...formData, imageUrl: data.url });
      setPreviewUrl(data.url);
    } catch (error) {
      console.error('Upload error:', error);
      setUploadError(error instanceof Error ? error.message : 'Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const clearImage = () => {
    onChange({ ...formData, imageUrl: '' });
    setPreviewUrl('');
  };

  const replaceImage = () => {
    // Trigger file input
    document.getElementById('image-upload').click();
  };

  return (
    <div className="space-y-4">
      {/* Image Upload Section */}
      <div>
        <label className="block text-gray-300 mb-2">Image</label>
        
        {!previewUrl ? (
          <div className="relative">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              disabled={uploading}
              className="hidden"
              id="image-upload"
            />
            <label
              htmlFor="image-upload"
              className={`
                flex flex-col items-center justify-center w-full h-40
                border-2 border-dashed border-gray-600 rounded-lg
                cursor-pointer hover:border-green-500 transition-colors
                ${uploading ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {uploading ? (
                <>
                  <Loader className="w-10 h-10 text-green-500 animate-spin mb-2" />
                  <p className="text-gray-400">Uploading...</p>
                </>
              ) : (
                <>
                  <Upload className="w-10 h-10 text-gray-400 mb-2" />
                  <p className="text-gray-400">Click to upload image</p>
                  <p className="text-gray-500 text-sm mt-1">Max size: 4.5MB</p>
                </>
              )}
            </label>
          </div>
        ) : (
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden border border-gray-600">
              <img
                src={previewUrl}
                alt="Preview"
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-2 right-2 flex gap-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  disabled={uploading}
                  className="hidden"
                  id="image-upload"
                />
                <button
                  type="button"
                  onClick={replaceImage}
                  disabled={uploading}
                  className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition-colors disabled:opacity-50"
                  title="Replace image"
                >
                  {uploading ? (
                    <Loader size={16} className="animate-spin" />
                  ) : (
                    <RefreshCw size={16} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={clearImage}
                  disabled={uploading}
                  className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-colors disabled:opacity-50"
                  title="Remove image"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            {originalUrl && originalUrl !== previewUrl && (
              <p className="text-yellow-500 text-sm mt-2 flex items-center gap-1">
                <RefreshCw size={14} />
                Image will be replaced when you save
              </p>
            )}
          </div>
        )}

        {uploadError && (
          <p className="text-red-500 text-sm mt-2">{uploadError}</p>
        )}
      </div>

      {/* Manual URL Input (fallback) */}
      <div>
        <label className="block text-gray-300 mb-2">Or enter Image URL manually</label>
        <input
          type="url"
          value={formData.imageUrl || ''}
          onChange={(e) => {
            onChange({ ...formData, imageUrl: e.target.value });
            setPreviewUrl(e.target.value);
          }}
          placeholder="https://example.com/image.jpg"
          className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
        />
      </div>

      {/* Caption */}
      <div>
        <label className="block text-gray-300 mb-2">Caption</label>
        <input
          type="text"
          value={formData.caption || ''}
          onChange={(e) => onChange({ ...formData, caption: e.target.value })}
          placeholder="Beautiful garden view"
          className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-gray-300 mb-2">Category</label>
        <select
          value={formData.category}
          onChange={(e) => onChange({ ...formData, category: e.target.value })}
          className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
        >
          <option value="rooms">Rooms</option>
          <option value="restaurant">Restaurant</option>
          <option value="bar">Bar</option>
          <option value="garden">Garden</option>
          <option value="exterior">Exterior</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Order */}
      <div>
        <label className="block text-gray-300 mb-2">Display Order</label>
        <input
          type="number"
          value={formData.order || 0}
          onChange={(e) => onChange({ ...formData, order: parseInt(e.target.value) || 0 })}
          placeholder="0"
          className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
        />
        <p className="text-gray-500 text-sm mt-1">Lower numbers appear first</p>
      </div>
    </div>
  );
}