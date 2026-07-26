// ============================================
// FILE: app/api/upload/route.js
// ============================================
import { put, del } from '@vercel/blob';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    // Get the file from the request
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json(
        { message: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      return NextResponse.json(
        { message: 'Only image files are allowed' },
        { status: 400 }
      );
    }

    // Validate file size (4.5MB limit)
    if (file.size > 4.5 * 1024 * 1024) {
      return NextResponse.json(
        { message: 'File size must be less than 4.5MB' },
        { status: 400 }
      );
    }

    // Generate unique filename
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 8);
    const extension = file.name.split('.').pop();
    const filename = `gallery/${timestamp}-${randomString}.${extension}`;

    // Upload to Vercel Blob
    const blob = await put(filename, file, {
      access: 'public',
      addRandomSuffix: false,
    });

    // Return the URL
    return NextResponse.json({
      url: blob.url,
      pathname: blob.pathname,
      contentType: blob.contentType,
      size: file.size,
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { message: 'Failed to upload file', error: String(error) },
      { status: 500 }
    );
  }
}

// Delete endpoint - this is just for blob cleanup
// The main deletion logic (including database) is in /api/gallery/[id]
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const url = searchParams.get('url');

    if (!url) {
      return NextResponse.json(
        { message: 'No URL provided' },
        { status: 400 }
      );
    }

    // Delete from Vercel Blob Storage
    await del(url);

    return NextResponse.json({ 
      message: 'Image deleted successfully from blob storage',
      deletedUrl: url 
    });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json(
      { message: 'Failed to delete file from blob storage', error: String(error) },
      { status: 500 }
    );
  }
}