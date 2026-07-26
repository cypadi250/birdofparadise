// ==========================================
// FILE 1: app/api/reservations/route.js
// ==========================================
import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Reservation from '@/models/Reservation'

// CREATE - Post new reservation
export async function POST(request) {
  try {
    await connectDB()

    const body = await request.json()
    const { fullName, email,phoneNumber, roomType, guests, checkIn, checkOut } = body

    // Validation
    if (!fullName || !email || !phoneNumber || !roomType || !guests || !checkIn || !checkOut) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Date validation
    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (checkInDate < today) {
      return NextResponse.json(
        { error: 'Check-in date cannot be in the past' },
        { status: 400 }
      )
    }

    if (checkOutDate <= checkInDate) {
      return NextResponse.json(
        { error: 'Check-out date must be after check-in date' },
        { status: 400 }
      )
    }

    // Create reservation
    const reservation = await Reservation.create({
      fullName,
      email,
      phoneNumber,
      roomType,
      guests: parseInt(guests),
      checkIn: checkInDate,
      checkOut: checkOutDate,
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Reservation created successfully',
        data: reservation,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Reservation error:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create reservation' },
      { status: 500 }
    )
  }
}

// READ - Get all reservations
export async function GET(request) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit')) || 50
    const page = parseInt(searchParams.get('page')) || 1
    const status = searchParams.get('status')
    const email = searchParams.get('email')
    const roomType = searchParams.get('roomType')
    const skip = (page - 1) * limit

    // Build query
    const query = {}
    if (status) query.status = status
    if (email) query.email = email
    if (roomType) query.roomType = roomType

    const reservations = await Reservation.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip)
      .lean()

    const total = await Reservation.countDocuments(query)

    return NextResponse.json({
      success: true,
      reservations,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Fetch reservations error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch reservations' },
      { status: 500 }
    )
  }
}
