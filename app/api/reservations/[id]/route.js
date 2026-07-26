// ==========================================
// FILE 2: app/api/reservations/[id]/route.js
// ==========================================
import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Reservation from '@/models/Reservation'

// READ - Get single reservation by ID
export async function GET(request, { params }) {
  try {
    await connectDB()

    const { id } = params

    const reservation = await Reservation.findById(id)

    if (!reservation) {
      return NextResponse.json(
        { error: 'Reservation not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: reservation,
    })
  } catch (error) {
    console.error('Fetch reservation error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch reservation' },
      { status: 500 }
    )
  }
}

// UPDATE - Update reservation
export async function PUT(request, { params }) {
  try {
    await connectDB()

    const { id } = params
    const body = await request.json()
    const { fullName, email, roomType, guests, checkIn, checkOut, status } = body

    // Find reservation
    const reservation = await Reservation.findById(id)

    if (!reservation) {
      return NextResponse.json(
        { error: 'Reservation not found' },
        { status: 404 }
      )
    }

    // Update fields
    if (fullName) reservation.fullName = fullName
    
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { error: 'Invalid email address' },
          { status: 400 }
        )
      }
      reservation.email = email
    }

    if (roomType) {
      if (!['standard', 'deluxe', 'suite', 'family'].includes(roomType)) {
        return NextResponse.json(
          { error: 'Invalid room type' },
          { status: 400 }
        )
      }
      reservation.roomType = roomType
    }

    if (guests) {
      const guestCount = parseInt(guests)
      if (guestCount < 1 || guestCount > 10) {
        return NextResponse.json(
          { error: 'Guests must be between 1 and 10' },
          { status: 400 }
        )
      }
      reservation.guests = guestCount
    }

    if (checkIn || checkOut) {
      const checkInDate = checkIn ? new Date(checkIn) : reservation.checkIn
      const checkOutDate = checkOut ? new Date(checkOut) : reservation.checkOut

      if (checkOutDate <= checkInDate) {
        return NextResponse.json(
          { error: 'Check-out date must be after check-in date' },
          { status: 400 }
        )
      }

      if (checkIn) reservation.checkIn = checkInDate
      if (checkOut) reservation.checkOut = checkOutDate
    }

    if (status) {
      if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
        return NextResponse.json(
          { error: 'Invalid status. Must be: pending, confirmed, or cancelled' },
          { status: 400 }
        )
      }
      reservation.status = status
    }

    await reservation.save()

    return NextResponse.json({
      success: true,
      message: 'Reservation updated successfully',
      data: reservation,
    })
  } catch (error) {
    console.error('Update reservation error:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to update reservation' },
      { status: 500 }
    )
  }
}

// DELETE - Delete reservation
export async function DELETE(request, { params }) {
  try {
    await connectDB()

    const { id } = params

    const reservation = await Reservation.findByIdAndDelete(id)

    if (!reservation) {
      return NextResponse.json(
        { error: 'Reservation not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Reservation deleted successfully',
      data: reservation,
    })
  } catch (error) {
    console.error('Delete reservation error:', error)
    return NextResponse.json(
      { error: 'Failed to delete reservation' },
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

    // Date validation if dates are being updated
    if (body.checkIn || body.checkOut) {
      const reservation = await Reservation.findById(id)
      if (!reservation) {
        return NextResponse.json(
          { error: 'Reservation not found' },
          { status: 404 }
        )
      }

      const checkInDate = body.checkIn ? new Date(body.checkIn) : reservation.checkIn
      const checkOutDate = body.checkOut ? new Date(body.checkOut) : reservation.checkOut

      if (checkOutDate <= checkInDate) {
        return NextResponse.json(
          { error: 'Check-out date must be after check-in date' },
          { status: 400 }
        )
      }
    }

    const reservation = await Reservation.findByIdAndUpdate(
      id,
      body,
      { new: true, runValidators: true }
    )

    if (!reservation) {
      return NextResponse.json(
        { error: 'Reservation not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Reservation updated successfully',
      data: reservation,
    })
  } catch (error) {
    console.error('Patch reservation error:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to update reservation' },
      { status: 500 }
    )
  }
}