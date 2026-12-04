
import { useCallback, useEffect, useState } from 'react'
import api from '../api/axios'

function Profile() {
  const [user, setUser] = useState(null)
  const [academicProfile, setAcademicProfile] = useState(null)
  const [dashboard, setDashboard] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const token = localStorage.getItem('token')

      if (!token) {
        setError('You are not logged in.')
        return
      }

      // Fetch account information
      const userResult = await api.get('/api/user/profile')

      if (userResult.data?.success) {
        setUser(userResult.data.data)
      } else {
        setError(
          userResult.data?.message ||
          'Unable to load account information.'
        )
      }

      // Fetch academic profile belonging to the logged-in user
      try {
        const profileResult = await api.get('/api/student/profile')

        if (profileResult.data?.success) {
          setAcademicProfile(profileResult.data.data)

          // Fetch dashboard only when academic profile exists
          try {
            const dashboardResult = await api.get('/api/dashboard')

            if (dashboardResult.data?.success) {
              setDashboard(dashboardResult.data.data)
            }
          } catch (dashboardError) {
            console.error('Dashboard error:', dashboardError)
          }
        }
      } catch (profileError) {
        if (profileError.response?.status !== 404) {
          console.error('Academic profile error:', profileError)
          setError(
            profileError.response?.data?.message ||
            'Unable to load academic profile.'
          )
        }

        setAcademicProfile(null)
        setDashboard(null)
      }
    } catch (err) {
      console.error('Profile error:', err)

      setError(
        err.response?.data?.message ||
        'Unable to load profile.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProfile()
  }, [fetchProfile])

  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-loading">
          <h2>Loading profile...</h2>
          <p>Please wait while we load your information.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-page">
      <div className="profile-container">

        <div className="profile-header">
          <p className="profile-eyebrow">MY PROFILE</p>
          <h1>Your Profile</h1>
          <p>
            View your account, academic information and performance
            associated with your ClearPath account.
          </p>
        </div>

        {error && (
          <div className="profile-error">
            {error}
          </div>
        )}

        {/* ACCOUNT INFORMATION */}
        {user && (
          <div className="profile-card">
            <div className="profile-card-header">
              <div className="profile-avatar">
                {user.fullName
                  ? user.fullName.charAt(0).toUpperCase()
                  : 'S'}
              </div>

              <div>
                <h2>Account Information</h2>
                <p>Your ClearPath account details</p>
              </div>
            </div>

            <div className="profile-info-grid">
              <div className="profile-info-item">
                <span className="profile-info-label">Full Name</span>
                <strong>{user.fullName || 'Not available'}</strong>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-label">Email</span>
                <strong>{user.email || 'Not available'}</strong>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-label">Role</span>
                <strong>{user.role || 'STUDENT'}</strong>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-label">Account ID</span>
                <strong>#{user.id ?? 'Not available'}</strong>
              </div>
            </div>
          </div>
        )}

        {/* ACADEMIC INFORMATION */}
        <div className="profile-card">
          <div className="profile-card-header">
            <div className="profile-section-icon">🎓</div>

            <div>
              <h2>Academic Information</h2>
              <p>Your current academic profile</p>
            </div>
          </div>

          {academicProfile ? (
            <div className="profile-info-grid">
              <div className="profile-info-item">
                <span className="profile-info-label">Branch</span>
                <strong>
                  {academicProfile.branch || 'Not available'}
                </strong>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-label">Current Semester</span>
                <strong>
                  {academicProfile.currentSemester != null
                    ? `Semester ${academicProfile.currentSemester}`
                    : 'Not available'}
                </strong>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-label">Current CGPA</span>
                <strong className="profile-highlight">
                  {academicProfile.cgpa ?? 'Not available'}
                </strong>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-label">Academic Status</span>
                <strong className="profile-status">
                  Profile Completed
                </strong>
              </div>
            </div>
          ) : (
            <div className="profile-no-academic">
              <h3>Academic profile not available</h3>
              <p>
                Complete your academic profile to provide ClearPath
                with your academic information.
              </p>
            </div>
          )}
        </div>

        {/* ACADEMIC PERFORMANCE */}
        {dashboard && (
          <div className="profile-card">
            <div className="profile-card-header">
              <div className="profile-section-icon">📊</div>

              <div>
                <h2>Academic Performance</h2>
                <p>Your latest academic performance overview</p>
              </div>
            </div>

            <div className="profile-info-grid">
              <div className="profile-info-item">
                <span className="profile-info-label">Average Marks</span>
                <strong className="profile-highlight">
                  {dashboard.averageMarks ?? 'Not available'}
                  {dashboard.averageMarks != null ? '%' : ''}
                </strong>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-label">Pass Percentage</span>
                <strong className="profile-highlight">
                  {dashboard.passPercentage ?? 'Not available'}
                  {dashboard.passPercentage != null ? '%' : ''}
                </strong>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-label">Performance Index</span>
                <strong>
                  {dashboard.performanceIndex ?? 'Not available'}
                </strong>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-label">Performance Category</span>
                <strong>
                  {dashboard.performanceCategory ?? 'Not available'}
                </strong>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-label">Academic Risk Level</span>
                <strong>
                  {dashboard.academicRiskLevel ?? 'Not available'}
                </strong>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-label">Active Backlogs</span>
                <strong>
                  {dashboard.activeBacklogs ?? 'Not available'}
                </strong>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-label">Pass Probability</span>
                <strong>
                  {dashboard.passProbability?.probability != null
  ? `${dashboard.passProbability.probability}%`
  : 'Not available'}
                </strong>
              </div>
            </div>
          </div>
        )}

        <div className="profile-note">
          <span>ℹ</span>
          <p>
            Your academic information is used by ClearPath to generate
            performance analytics, identify academic risks, and recommend
            recovery strategies.
          </p>
        </div>

      </div>
    </div>
  )
}

export default Profile
