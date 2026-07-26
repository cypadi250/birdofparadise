import mongoose from 'mongoose'

const ReservationSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: [255, 'Name cannot be more than 255 characters'],
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please enter a valid email',
      ],
    },

    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    
    },

    roomType: {
      type: String,
      required: [true, 'Room type is required'],
      enum: ['standard', 'deluxe', 'suite', 'family'],
    },

    guests: {
      type: Number,
      required: [true, 'Number of guests is required'],
      min: [1, 'At least 1 guest is required'],
      max: [10, 'Maximum 10 guests allowed'],
    },

    checkIn: {
      type: Date,
      required: [true, 'Check-in date is required'],
    },

    checkOut: {
      type: Date,
      required: [true, 'Check-out date is required'],
    },

    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
)

// Index for faster queries
ReservationSchema.index({ email: 1, createdAt: -1 })
ReservationSchema.index({ checkIn: 1, checkOut: 1 })

export default mongoose.models.Reservation || mongoose.model('Reservation', ReservationSchema)
