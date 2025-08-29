import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Login.css'

const API = import.meta.env.VITE_API_URL || ''

export default function Login() {
  const [form, setForm] = useState({ email:'', password:'' })
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleChange(e){ setForm({...form, [e.target.name]: e.target.value}) }

  async function handleSubmit(e){
    e.preventDefault()
    setError('')
    try {
      const res = await fetch(`${API}/api/auth/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
      const data = await res.json()
      if(!res.ok) throw new Error(data.message || 'Login failed')
      login(data)
      navigate('/')
    } catch(err){ setError(err.message) }
  }

  return (
    <div className="scontainer">
      <div className="card auth-card">
        <h2 className="section-title" style={{marginTop:0}}>Login</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label>Email</label><input className="input" type="email" name="email" value={form.email} onChange={handleChange} required/></div>
          <div className="form-group"><label>Password</label><input className="input" type="password" name="password" value={form.password} onChange={handleChange} required/></div>
          <button className="btn" type="submit">Login</button>
        </form>
        <p style={{marginTop:12}}>No account? <Link to="/signup">Sign up</Link></p>
      </div>
    </div>
  )
}