import { NextResponse } from 'next/server'
import { removeAuthCookie } from '@/lib/auth'

export async function POST(request) {
  try {
    // Remove auth cookie
    removeAuthCookie()

    return NextResponse.json(
      {
        success: true,
        message: 'Logged out successfully',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Logout error:', error)
    return NextResponse.json(
      { error: 'Logout failed' },
      { status: 500 }
    )
  }
}