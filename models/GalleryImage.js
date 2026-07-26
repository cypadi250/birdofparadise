import mongoose from 'mongoose'

const GalleryImageSchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true,
      maxlength: [500, 'URL cannot be more than 500 characters'],
    },
    caption: {
      type: String,
      trim: true,
      maxlength: [255, 'Caption cannot be more than 255 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['rooms', 'restaurant', 'bar', 'garden', 'exterior', 'other'],
      lowercase: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
)

// Index for faster queries
GalleryImageSchema.index({ category: 1, order: 1 })
GalleryImageSchema.index({ isActive: 1 })

export default mongoose.models.GalleryImage || mongoose.model('GalleryImage', GalleryImageSchema)