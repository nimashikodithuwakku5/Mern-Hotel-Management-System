import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Signup.css'


// Point to backend URL (port 4000)
const API = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export default function Signup() {
  const [form, setForm] = useState({ name:'', email:'', password:'' })
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleChange(e){
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e){
    e.preventDefault()
    setError('')

    try {
      const res = await fetch(`${API}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })

      // Safe JSON parsing in case backend fails
      let data
      try { 
        data = await res.json()
      } catch {
        data = { message: 'Invalid response from server' }
      }

      if (!res.ok) throw new Error(data.message || 'Sign up failed')

      // Login user and redirect
      login(data)
      navigate('/')
    } catch(err){
      setError(err.message)
    }
  }

  return (
    <div className="scontainer">
      <div className="card auth-card">
        <h2 className="section-title" style={{ marginTop: 0 }}>Sign up</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name with Initials</label>
            <input className="input" name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input className="input" type="email" name="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="input" type="password" name="password" value={form.password} onChange={handleChange} required />
          </div>
          <button className="btn" type="submit">Create account</button>
        </form>
        <p style={{ marginTop: 12 }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}
