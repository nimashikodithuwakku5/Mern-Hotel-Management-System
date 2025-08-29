import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import './BookingModal.css'

const API = import.meta.env.VITE_API_URL || ''

export default function BookingModal({ open, onClose, room }) {
  const [form, setForm] = useState({ name:'', phone:'', date:'', time:'' })
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const { user } = useAuth()

  if (!open) return null

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(''); setSuccess('')
    try {
      const res = await fetch(`${API}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(user?.token ? { 'Authorization': `Bearer ${user.token}` } : {})
        },
        body: JSON.stringify({ ...form, roomId: room?.id, roomTitle: room?.title })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Failed to book')
      setSuccess(data.message || 'Booking successful!')
      setForm({ name:'', phone:'', date:'', time:'' })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e)=>e.stopPropagation()}>
        <h3>Book Now{room ? ` - ${room.title}` : ''}</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name with Initials</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required/>
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone number</label>
            <input id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+94 7X XXX XXXX" required/>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input type="date" id="date" name="date" value={form.date} onChange={handleChange} required/>
            </div>
            <div className="form-group">
              <label htmlFor="time">Time</label>
              <input type="time" id="time" name="time" value={form.time} onChange={handleChange} required/>
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn">Confirm Booking</button>
          </div>
        </form>
      </div>
    </div>
  )
}