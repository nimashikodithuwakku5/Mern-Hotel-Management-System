import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'
import mongoose from 'mongoose'

import authRoutes from './routes/auth.js'
import bookingRoutes from './routes/bookings.js'

dotenv.config()

const app = express()

app.use(cors({ origin: true, credentials: true }))
app.use(express.json())
app.use(morgan('dev'))

// Health check
app.get('/api/health', (req,res)=>res.json({ ok:true }))

app.use('/api/auth', authRoutes)
app.use('/api/bookings', bookingRoutes)

const PORT = process.env.PORT || 4000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/hotel_booking_db'

mongoose.connect(MONGO_URI).then(()=>{
  console.log('MongoDB connected')
  app.listen(PORT, ()=>console.log('Server running on port', PORT))
}).catch(err=>{
  console.error('Mongo connection error', err)
  process.exit(1)
})