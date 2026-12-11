import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'

export default function Register({ onLogin }) {
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    localStorage.removeItem('token')
    try {
      const data = await api('/register/', { method: 'POST', body: JSON.stringify(form) })
      onLogin(data)
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Create Account</h2>
      <label>
        Username
        <input name="username" value={form.username} onChange={handleChange} required />
      </label>
      <label>
        Email
        <input type="email" name="email" value={form.email} onChange={handleChange} required />
      </label>
      <label>
        Password (at least 8 characters)
        <input type="password" name="password" value={form.password} onChange={handleChange} required />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit">Register</button>
    </form>
  )
}
