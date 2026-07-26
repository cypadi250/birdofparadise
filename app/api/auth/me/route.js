import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import { verifyToken } from '@/lib/auth'

export async function GET() {
  try {
    await connectDB()

    // Get token from cookies
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value

    console.log('Token from cookies:', token) // Debug log

    if (!token) {
      console.log('No token found in cookies') // Debug log
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    // Verify token
    const decoded = verifyToken(token)

    console.log('Decoded token:', decoded) // Debug log

    if (!decoded) {
      console.log('Invalid token') // Debug log
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      )
    }

    // Find user by ID from token
    const user = await User.findById(decoded.id).select('-password')

    if (!user) {
      console.log('User not found for ID:', decoded.id) // Debug log
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Update last login
    user.lastLogin = new Date()
    await user.save()

    return NextResponse.json(
      {
        success: true,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          createdAt: user.createdAt,
          lastLogin: user.lastLogin,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Auth check error:', error)
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    )
  }
}