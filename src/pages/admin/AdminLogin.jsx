import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginAdmin } from '../../firebase/auth'
import { useAuth } from '../../context/AuthContext'
import { Navigate } from 'react-router-dom'

function AdminLogin() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // already logged in thakle sorasori dashboard e pathiye dao
  if (!loading && user) {
    return <Navigate to="/admin" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await loginAdmin(email, password)
      navigate('/admin')
    } catch (err) {
      // Firebase error code gula shundor kore dekhano
      const messages = {
        'auth/invalid-credential': 'Email ba password vul hoyeche.',
        'auth/invalid-email': 'Email address ta valid na.',
        'auth/too-many-requests': 'Onek beshi try kora hoyeche, ektu por abar try koro.',
      }
      setError(messages[err.code] || 'Login e shomossha hoyeche. Abar try koro.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream text-ink flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="font-heading font-medium text-3xl mb-1">Admin Login</h1>
        <p className="text-muted text-sm mb-8">Libro dashboard e access korte login koro</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs tracking-wide uppercase text-muted mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-cream-border rounded-lg px-4 py-2.5 text-sm bg-cream-alt2 outline-none focus:ring-1 focus:ring-ink"
            />
          </div>

          <div>
            <label className="block text-xs tracking-wide uppercase text-muted mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-cream-border rounded-lg px-4 py-2.5 text-sm bg-cream-alt2 outline-none focus:ring-1 focus:ring-ink"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            data-cursor="click"
            className="w-full bg-ink text-cream px-6 py-3 rounded-lg text-sm disabled:opacity-50"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdminLogin
