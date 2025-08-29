import { Router } from 'express'
import Booking from '../models/Booking.js'
import { optionalAuth } from '../middleware/auth.js'

const router = Router()

// Create booking (auth optional; associates user if token provided)
router.post('/', optionalAuth, async (req,res)=>{
  try {
    const { name, phone, date, time, roomId, roomTitle } = req.body
    if(!name || !phone || !date || !time) return res.status(400).json({ message: 'Missing required fields' })
    const booking = await Booking.create({
      name, phone, date, time, roomId, roomTitle,
      userId: req.user?.id
    })
    res.status(201).json({ message: 'Successfully booked! We will contact you shortly.', bookingId: booking._id })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

// (Optional) list bookings for admin demo (not authenticated; in real app lock this down)
router.get('/', async (req,res)=>{
  const list = await Booking.find().sort({ createdAt: -1 }).lean()
  res.json(list)
})

export default router