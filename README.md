# MERN Hotel Booking (Booking.com-style)
Frontend: React + Vite + plain CSS.  
Backend: Node + Express + MongoDB (Mongoose).

## Run the whole project (dev)
### 1) Backend
```bash
cd backend
cp .env.example .env
# edit .env if needed
npm install
npm run dev
```

### 2) Frontend
```bash
cd ../frontend
npm install
npm run dev
```
Visit the URL Vite prints (usually http://localhost:5173). Vite proxies `/api` to `http://localhost:4000`.

## Deploy notes
- Frontend can be built with `npm run build` and hosted statically.
- Set `VITE_API_URL` env var on the front-end host if your API is on a different origin.