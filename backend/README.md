# Backend (Node + Express + MongoDB)

## Setup
1. Create `.env` from `.env.example` and set values:
   ```
   MONGO_URI=mongodb://localhost:27017/hotel_booking_db
   PORT=4000
   JWT_SECRET=your-strong-secret
   ```
2. Install & run:
   ```bash
   npm install
   npm run dev
   ```

## Endpoints
- `POST /api/auth/signup` { name, email, password } → { token, name, email }
- `POST /api/auth/login` { email, password } → { token, name, email }
- `POST /api/bookings` { name, phone, date, time, roomId?, roomTitle? } (Authorization: Bearer token optional)
- `GET /api/bookings` (demo only)

## Notes
- Booking creation works without login. If a JWT is provided, it links the booking to that user.
- Lock down `GET /api/bookings` in production.