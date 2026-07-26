// ============================================
// FILE: app/api/gallery/bulk/route.js
// ============================================

import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import GalleryImage from '@/models/GalleryImage'

export async function POST(request) {
  try {
    await connectDB()
    const body = await request.json()

    // Validate array
    if (!Array.isArray(body)) {
      return NextResponse.json(
        { error: 'Request body must be an array of image objects' },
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

    // Validate each item before inserting
    for (const item of body) {
      if (!item.imageUrl || !item.category) {
        return NextResponse.json(
          { error: 'Each item must include imageUrl and category' },
          { status: 400 }
        )
      }

      if (!validCategories.includes(item.category.toLowerCase())) {
        return NextResponse.json(
          { error: `Invalid category: ${item.category}` },
          { status: 400 }
        )
      }

      // Normalize categories
      item.category = item.category.toLowerCase()

      // Default values
      if (!item.order) item.order = 0
      if (item.isActive === undefined) item.isActive = true
    }

    // Insert all images at once
    const saved = await GalleryImage.insertMany(body)

    return NextResponse.json(
      {
        success: true,
        message: 'Bulk upload completed successfully',
        count: saved.length,
        data: saved,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Bulk upload error:', error)
    return NextResponse.json(
      { error: 'Failed to upload images in bulk' },
      { status: 500 }
    )
  }
}
