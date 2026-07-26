// ============================================
// FILE: app/api/gallery/[id]/route.js
// ============================================

import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import GalleryImage from '@/models/GalleryImage';
import { del } from '@vercel/blob';

// ---------------------------------------------------------
// GET single gallery item by ID
// ---------------------------------------------------------
export async function GET(request, { params }) {
  try {
    await connectDB();
    const { id } = params;

    const image = await GalleryImage.findById(id).lean();

    if (!image) {
      return NextResponse.json(
        { message: 'Image not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(image);
  } catch (error) {
    console.error('Error fetching gallery item:', error);
    return NextResponse.json(
      { message: 'Failed to fetch gallery item', error: String(error) },
      { status: 500 }
    );
  }
}

// ---------------------------------------------------------
// PUT - Update gallery item
// ---------------------------------------------------------
export async function PUT(request, { params }) {
  try {
    await connectDB();

    const { id } = params;
    const body = await request.json();

    const updatedImage = await GalleryImage.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true }
    );

    if (!updatedImage) {
      return NextResponse.json(
        { message: 'Image not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: 'Gallery item updated successfully',
      image: updatedImage,
    });
  } catch (error) {
    console.error('Error updating gallery item:', error);
    return NextResponse.json(
      { message: 'Failed to update gallery item', error: String(error) },
      { status: 500 }
    );
  }
}

// ---------------------------------------------------------
// DELETE - Delete from both Blob storage AND database
// ---------------------------------------------------------
export async function DELETE(request, { params }) {
  try {
    await connectDB();
    const { id } = params;

    // Step 1: Get image details
    const image = await GalleryImage.findById(id);

    if (!image) {
      return NextResponse.json(
        { message: 'Image not found' },
        { status: 404 }
      );
    }

    // Step 2: Delete from blob storage if needed
    if (image.imageUrl && image.imageUrl.includes('blob.vercel-storage.com')) {
      try {
        await del(image.imageUrl);
        console.log('✅ Deleted from blob storage:', image.imageUrl);
      } catch (blobError) {
        console.error('⚠️ Failed to delete from blob storage:', blobError);
      }
    }

    // Step 3: Delete from database
    await GalleryImage.findByIdAndDelete(id);
    console.log('✅ Deleted from database:', id);

    return NextResponse.json({
      message: 'Gallery item deleted successfully from both blob storage and database',
      deletedId: id,
      deletedUrl: image.imageUrl,
    });
  } catch (error) {
    console.error('Error deleting gallery item:', error);
    return NextResponse.json(
      { message: 'Failed to delete gallery item', error: String(error) },
      { status: 500 }
    );
  }
}
