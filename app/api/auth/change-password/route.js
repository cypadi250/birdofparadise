import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export async function PUT(request) {
  try {
    await connectDB()

    const token = request.headers.get('authorization')?.split(' ')[1]

    if (!token) {
      return NextResponse.json(
        { error: 'Not authorized' },
        { status: 401 }
      )
    }

    // Decode token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const body = await request.json()
    const { currentPassword, newPassword } = body

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { error: 'Please provide all fields' },
        { status: 400 }
      )
    }

    // Validate new password
    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: 'New password must be at least 6 characters' },
        { status: 400 }
      )
    }

    // Find user
    const user = await User.findById(decoded.id).select('+password')

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Check current password
    const isMatch = await bcrypt.compare(currentPassword, user.password)

    if (!isMatch) {
      return NextResponse.json(
        { error: 'Current password is incorrect' },
        { status: 400 }
      )
    }

    // Update password
    user.password = newPassword
    await user.save() // triggers the hashing pre('save')

    return NextResponse.json(
      { success: true, message: 'Password updated successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Password change error:', error)

    return NextResponse.json(
      { error: 'Password change failed. Please try again.' },
      { status: 500 }
    )
  }
}
