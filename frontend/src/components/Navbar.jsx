
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

function Navbar() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token')

        if (!token) {
          navigate('/login')
          return
        }

        const response = await api.get('/api/user/profile')

        if (response.data?.success) {
          setUser(response.data.data)
        }
      } catch (error) {
        console.error('Unable to load navbar user:', error)
      }
    }

    fetchUser()
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  const userInitial = user?.fullName
    ? user.fullName.charAt(0).toUpperCase()
    : 'S'

  return (
    <header className="navbar">

      <div className="navbar-left">
        <div>
          <h2>Dashboard</h2>
          <p>Academic Recovery</p>
        </div>
      </div>

      <div className="navbar-right">

        <button
  className="notification-button"
  onClick={() => navigate('/notifications')}
  title="View notifications"
>
          🔔
          <span className="notification-dot"></span>
        </button>

        <div className="navbar-profile">

          <div className="navbar-avatar">
            {userInitial}
          </div>

          <div className="navbar-user">
            <strong>
              {user?.fullName || 'Loading...'}
            </strong>

            <span>
              {user?.email || ''}
            </span>
          </div>

        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </header>
  )
}

export default Navbar
