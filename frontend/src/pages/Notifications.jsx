
import { useEffect, useState } from 'react'
import api from '../api/axios'

function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [markingId, setMarkingId] = useState(null)

  const fetchNotifications = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await api.get('/api/notifications')

      console.log('Notifications response:', response.data)

      if (response.data?.success) {
        setNotifications(response.data.data || [])
      } else {
        setError(
          response.data?.message ||
          'Unable to fetch notifications.'
        )
      }
    } catch (err) {
      console.error('Notifications error:', err)

      setError(
        err.response?.data?.message ||
        'Unable to load notifications.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNotifications()
  }, [])

  const handleMarkAsRead = async (notificationId) => {
    try {
      setMarkingId(notificationId)

      const response = await api.patch(
        `/api/notifications/${notificationId}/read`,
        {}
      )

      console.log('Mark notification as read:', response.data)

      if (response.data?.success) {
        setError('')

        setNotifications((previousNotifications) =>
          previousNotifications.map((notification) =>
            notification.id === notificationId
              ? {
                  ...notification,
                  isRead: true,
                }
              : notification
          )
        )
      } else {
        setError(
          response.data?.message ||
          'Unable to mark notification as read.'
        )
      }
    } catch (err) {
      console.error('Mark notification as read error:', err)

      setError(
        err.response?.data?.message ||
        'Unable to mark notification as read.'
      )
    } finally {
      setMarkingId(null)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return ''

    const date = new Date(dateString)

    if (Number.isNaN(date.getTime())) {
      return dateString
    }

    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length

  return (
    <div className="notifications-page">

      <div className="notifications-header">
        <div>
          <p className="notifications-eyebrow">
            ACADEMIC UPDATES
          </p>

          <h1>Notifications</h1>

          <p>
            Stay updated with your academic progress,
            recommendations, and important ClearPath alerts.
          </p>
        </div>

        <div className="notifications-summary">
          <span>UNREAD</span>
          <strong>{unreadCount}</strong>
        </div>
      </div>

      {error && (
        <div className="notifications-error">
          {error}

          <button onClick={fetchNotifications}>
            Retry
          </button>
        </div>
      )}

      {loading && (
        <div className="notifications-empty">
          <h3>Loading notifications...</h3>

          <p>
            Please wait while we fetch your latest updates.
          </p>
        </div>
      )}

      {!loading && notifications.length > 0 && (
        <div className="notifications-list">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`notification-card ${
                notification.isRead
                  ? 'notification-read'
                  : 'notification-unread'
              }`}
            >
              <div className="notification-icon">
                {notification.isRead ? '✓' : '●'}
              </div>

              <div className="notification-content">
                <div className="notification-top">
                  <h3>
                    {notification.title}
                  </h3>

                  {!notification.isRead && (
                    <span className="notification-badge">
                      New
                    </span>
                  )}
                </div>

                <p className="notification-message">
                  {notification.message}
                </p>

                <div className="notification-meta">
                  <span>
                    {notification.type}
                  </span>

                  <span>
                    {formatDate(notification.createdAt)}
                  </span>
                </div>
              </div>

              {!notification.isRead && (
                <button
                  className="mark-read-button"
                  onClick={() =>
                    handleMarkAsRead(notification.id)
                  }
                  disabled={markingId === notification.id}
                >
                  {markingId === notification.id
                    ? 'Marking...'
                    : 'Mark as read'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {!loading &&
        !error &&
        notifications.length === 0 && (
          <div className="notifications-empty">
            <div className="empty-notification-icon">
              🔔
            </div>

            <h3>No notifications</h3>

            <p>
              You're all caught up. New academic updates
              will appear here.
            </p>
          </div>
        )}
    </div>
  )
}

export default Notifications
