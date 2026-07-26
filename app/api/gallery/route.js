// ============================================
// FILE: app/api/gallery/route.js
// ============================================

import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import GalleryImage from '@/models/GalleryImage'
import { del } from '@vercel/blob'

// -------------------------------------------------
// GET ALL GALLERY IMAGES (with filters)
// -------------------------------------------------
export async function GET(request) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const limit = parseInt(searchParams.get('limit')) || 200

    const query = { isActive: true }
    if (category && category !== 'all') query.category = category.toLowerCase()

    const images = await GalleryImage.find(query)
      .sort({ order: 1, createdAt: -1 })
      .limit(limit)
      .lean()

    return NextResponse.json({
      success: true,
      data: images,
    })
  } catch (error) {
    console.error('Fetch gallery error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch gallery images' },
      { status: 500 }
    )
  }
}

// -------------------------------------------------
// CREATE NEW IMAGE
// -------------------------------------------------
export async function POST(request) {
  try {
    await connectDB()
    const body = await request.json()

    const { imageUrl, caption, category, order } = body

    if (!imageUrl || !category) {
      return NextResponse.json(
        { error: 'Image URL and category are required' },
        { status: 400 }
      )
    }

    const validCategories = [
      'rooms',
      'restaurant',
      'bar',
      'garden',
      'exterior',
      'other',
    ]

    if (!validCategories.includes(category.toLowerCase())) {
      return NextResponse.json({ error: 'Invalid category' }, { status: 400 })
    }

    const image = await GalleryImage.create({
      imageUrl,
      caption,
      category: category.toLowerCase(),
      order: order || 0,
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Image added successfully',
        image,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Add image error:', error)

    if (error.name === 'ValidationError') {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json(
      { error: 'Failed to add image' },
      { status: 500 }
    )
  }
}

// -------------------------------------------------
// DELETE IMAGE (with blob deletion)
// -------------------------------------------------
export async function DELETE(request) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Image ID is required' }, { status: 400 })
    }

    const image = await GalleryImage.findById(id)
    if (!image) {
      return NextResponse.json({ error: 'Image not found' }, { status: 404 })
    }

    // Delete from blob storage
    if (image.imageUrl?.includes('blob.vercel-storage.com')) {
      try {
        await del(image.imageUrl)
        console.log('Deleted from blob storage:', image.imageUrl)
      } catch (err) {
        console.error('Blob deletion failed:', err)
      }
    }

    await GalleryImage.findByIdAndDelete(id)

    return NextResponse.json(
      { success: true, message: 'Image deleted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Delete image error:', error)
    return NextResponse.json(
      { error: 'Failed to delete image' },
      { status: 500 }
    )
  }
}

// -------------------------------------------------
// UPDATE IMAGE (PATCH)
// -------------------------------------------------
export async function PATCH(request) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Image ID is required' }, { status: 400 })
    }

    const body = await request.json()
    const updates = {}

    if (body.caption !== undefined) updates.caption = body.caption
    if (body.category !== undefined) updates.category = body.category.toLowerCase()
    if (body.order !== undefined) updates.order = body.order
    if (body.isActive !== undefined) updates.isActive = body.isActive

    const image = await GalleryImage.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    )

    if (!image) {
      return NextResponse.json({ error: 'Image not found' }, { status: 404 })
    }

    return NextResponse.json(
      { success: true, message: 'Image updated successfully', image },
      { status: 200 }
    )
  } catch (error) {
    console.error('Update image error:', error)

    if (error.name === 'ValidationError') {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json(
      { error: 'Failed to update image' },
      { status: 500 }
    )
  }
}
