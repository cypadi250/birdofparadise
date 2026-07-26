// ==========================================
// FILE 2: app/api/contact/[id]/route.js
// ==========================================
import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import ContactMessage from '@/models/ContactMessage'

// READ - Get single contact message by ID
export async function GET(request, { params }) {
  try {
    await connectDB()

    const { id } = params

    const message = await ContactMessage.findById(id)

    if (!message) {
      return NextResponse.json(
        { error: 'Message not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: message,
    })
  } catch (error) {
    console.error('Fetch message error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch message' },
      { status: 500 }
    )
  }
}

// UPDATE - Update contact message (mainly for status)
export async function PUT(request, { params }) {
  try {
    await connectDB()

    const { id } = params
    const body = await request.json()
    const { status, name, email, message } = body

    // Find message
    const contactMessage = await ContactMessage.findById(id)

    if (!contactMessage) {
      return NextResponse.json(
        { error: 'Message not found' },
        { status: 404 }
      )
    }

    // Update fields
    if (status) {
      if (!['new', 'read', 'replied'].includes(status)) {
        return NextResponse.json(
          { error: 'Invalid status. Must be: new, read, or replied' },
          { status: 400 }
        )
      }
      contactMessage.status = status
    }

    if (name) contactMessage.name = name
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { error: 'Invalid email address' },
          { status: 400 }
        )
      }
      contactMessage.email = email
    }
    if (message) {
      if (message.length < 10 || message.length > 2000) {
        return NextResponse.json(
          { error: 'Message must be between 10 and 2000 characters' },
          { status: 400 }
        )
      }
      contactMessage.message = message
    }

    await contactMessage.save()

    return NextResponse.json({
      success: true,
      message: 'Contact message updated successfully',
      data: contactMessage,
    })
  } catch (error) {
    console.error('Update message error:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to update message' },
      { status: 500 }
    )
  }
}

// DELETE - Delete contact message
export async function DELETE(request, { params }) {
  try {
    await connectDB()

    const { id } = params

    const message = await ContactMessage.findByIdAndDelete(id)

    if (!message) {
      return NextResponse.json(
        { error: 'Message not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Contact message deleted successfully',
      data: message,
    })
  } catch (error) {
    console.error('Delete message error:', error)
    return NextResponse.json(
      { error: 'Failed to delete message' },
      { status: 500 }
    )
  }
}

// PATCH - Partial update (e.g., just status change)
export async function PATCH(request, { params }) {
  try {
    await connectDB()

    const { id } = params
    const body = await request.json()

    const message = await ContactMessage.findByIdAndUpdate(
      id,
      body,
      { new: true, runValidators: true }
    )

    if (!message) {
      return NextResponse.json(
        { error: 'Message not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Contact message updated successfully',
      data: message,
    })
  } catch (error) {
    console.error('Patch message error:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to update message' },
      { status: 500 }
    )
  }
}