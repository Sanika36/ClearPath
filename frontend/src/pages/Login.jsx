
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../api/authApi'
import api from '../api/axios'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setMessage('')

    try {
      const result = await login(email, password)

      if (result.success) {
        localStorage.setItem('token', result.data)
        localStorage.setItem('userEmail', email)

        // Clear old account-specific UI cache.
        localStorage.removeItem('academicProfile')
        localStorage.removeItem('academicProfileCompleted')
        localStorage.removeItem('backlogCompleted')
        localStorage.removeItem('examAttemptCompleted')
        localStorage.removeItem('academicOnboardingCompleted')

        try {
          // Check the academic profile belonging to this logged-in user.
          await api.get('/api/student/profile')
          navigate('/dashboard')
        } catch (profileError) {
          if (profileError.response?.status === 404) {
            navigate('/profile')
          } else {
            console.error('Academic profile check failed:', profileError)
            setMessage(
              'You are signed in, but we could not verify your academic profile. Please try again.'
            )
          }
        }
      } else {
        setMessage(result.message || 'Login failed')
      }
    } catch (error) {
      console.error('Login error:', error)

      if (error.response?.data?.message) {
        setMessage(error.response.data.message)
      } else {
        setMessage('Unable to connect to the server.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="brand">
          <div className="brand-logo">CP</div>
          <h1>ClearPath</h1>
          <p>Academic Recovery</p>
        </div>

        <div className="login-intro">
          <h2>
            Turn academic setbacks
            <br />
            into a clear path forward.
          </h2>

          <p>
            Track your academic performance, manage backlogs,
            and get personalized insights to improve your results.
          </p>
        </div>

        <div className="login-footer">
          Intelligent Academic Analytics & Backlog Recovery Platform
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="mobile-brand">
            <div className="brand-logo">CP</div>
            <span>ClearPath</span>
          </div>

          <div className="login-heading">
            <h2>Welcome back</h2>
            <p>Sign in to continue to your academic dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          {message && (
            <div
              className={`login-message ${
                message.toLowerCase().includes('successful')
                  ? 'success'
                  : 'error'
              }`}
            >
              {message}
            </div>
          )}

          <div className="login-note">
            Don't have an account?{' '}
            <Link
              to="/register"
              style={{
                color: '#60a5fa',
                textDecoration: 'none',
                fontWeight: '600',
              }}
            >
              Create one
            </Link>
          </div>

          <p className="login-note">
            Your academic journey starts here.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
