
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

function Backlogs() {
  const navigate = useNavigate()

  const [subjects, setSubjects] = useState([])
  const [backlogs, setBacklogs] = useState([])
  const [loadingSubjects, setLoadingSubjects] = useState(true)
  const [loadingBacklogs, setLoadingBacklogs] = useState(true)
  const [backlogError, setBacklogError] = useState('')

  const [formData, setFormData] = useState({
    subjectId: '',
    totalAttempts: 1,
    active: true,
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  // Fetch saved backlogs belonging to the logged-in student
  const fetchBacklogs = async () => {
    try {
      setLoadingBacklogs(true)
      setBacklogError('')

      const response = await api.get('/api/student/backlogs')

      if (response.data?.success) {
        setBacklogs(response.data.data || [])
      } else {
        setBacklogError('Unable to load saved backlogs.')
      }
    } catch (error) {
      console.error('Backlog loading error:', error)

      setBacklogError(
        error.response?.data?.message ||
        'Unable to load saved backlogs.'
      )
    } finally {
      setLoadingBacklogs(false)
    }
  }

  // Fetch subjects and saved backlogs when component loads
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        setLoadingSubjects(true)

        const response = await api.get('/api/student/subjects')

        if (response.data?.success) {
          setSubjects(response.data.data || [])
        } else {
          setMessage('Unable to load subjects.')
          setMessageType('error')
        }
      } catch (error) {
        console.error('Subject loading error:', error)

        setMessage(
          error.response?.data?.message ||
          'Unable to load subjects. Please try again.'
        )

        setMessageType('error')
      } finally {
        setLoadingSubjects(false)
      }
    }

    fetchSubjects()
    fetchBacklogs()
  }, [])

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  // Add a new backlog
  const handleSubmit = async (e) => {
    e.preventDefault()

    setMessage('')
    setMessageType('')

    if (!formData.subjectId) {
      setMessage('Please select a subject.')
      setMessageType('error')
      return
    }

    if (
      !formData.totalAttempts ||
      Number(formData.totalAttempts) < 1
    ) {
      setMessage('Attempts must be at least 1.')
      setMessageType('error')
      return
    }

    try {
      setLoading(true)

      const response = await api.post('/api/student/backlogs', {
        subjectId: Number(formData.subjectId),
        totalAttempts: Number(formData.totalAttempts),
        active: formData.active,
      })

      if (response.data?.success) {
        setMessage(
          response.data.message || 'Backlog added successfully.'
        )

        setMessageType('success')

        setFormData({
          subjectId: '',
          totalAttempts: 1,
          active: true,
        })

        // Refresh saved backlog records from backend
        await fetchBacklogs()
      } else {
        setMessage(
          response.data?.message || 'Unable to add backlog.'
        )

        setMessageType('error')
      }
    } catch (error) {
      console.error('Backlog error:', error)

      setMessage(
        error.response?.data?.message ||
        'Unable to add backlog.'
      )

      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  // Continue to the next academic setup page
  const handleContinue = () => {
    navigate('/academic-information')
  }

  return (
    <div className="backlogs-page">
      <div className="backlogs-header">
        <div>
          <p className="backlogs-eyebrow">ACADEMIC RECOVERY</p>
          <h1>Backlogs</h1>

          <p>
            Manage the subjects you need to clear and keep
            track of your academic recovery.
          </p>
        </div>

        <div className="backlogs-summary">
          <span>BACKLOG MANAGEMENT</span>
          <strong>Stay on track</strong>
        </div>
      </div>

      <div className="backlogs-content">
        <div className="backlog-card">
          <div className="backlog-card-header">
            <div>
              <h2>Add a backlog</h2>
              <p>
                Select a subject that you need to clear.
              </p>
            </div>

            <div className="backlog-icon">+</div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="backlog-form"
          >
            <div className="backlog-form-group">
              <label htmlFor="subjectId">Select Subject</label>

              <select
                id="subjectId"
                name="subjectId"
                value={formData.subjectId}
                onChange={handleChange}
                disabled={loadingSubjects || subjects.length === 0}
                required
              >
                <option value="">
                  {loadingSubjects
                    ? 'Loading subjects...'
                    : subjects.length === 0
                      ? 'No subjects available'
                      : 'Choose a subject'}
                </option>

                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.subjectCode} - {subject.subjectName}
                    {' '}(Semester {subject.semester})
                  </option>
                ))}
              </select>

              <span className="backlog-help">
                Select the subject for which you have a backlog.
              </span>
            </div>

            <div className="backlog-form-group">
              <label htmlFor="totalAttempts">Total Attempts</label>

              <input
                id="totalAttempts"
                name="totalAttempts"
                type="number"
                min="1"
                value={formData.totalAttempts}
                onChange={handleChange}
                required
              />

              <span className="backlog-help">
                Number of times you have attempted this subject.
              </span>
            </div>

            <div className="backlog-toggle-row">
              <div>
                <label htmlFor="active">Active Backlog</label>
                <p>
                  Keep this enabled if the subject is still pending.
                </p>
              </div>

              <label className="switch">
                <input
                  id="active"
                  name="active"
                  type="checkbox"
                  checked={formData.active}
                  onChange={handleChange}
                />

                <span className="slider"></span>
              </label>
            </div>

            {message && (
              <div className={`backlog-message ${messageType}`}>
                {message}
              </div>
            )}

            <button
              type="submit"
              className="backlog-submit"
              disabled={loading || loadingSubjects || subjects.length === 0}
            >
              {loading ? 'Adding backlog...' : 'Add Backlog'}
            </button>

            {!loadingBacklogs && !backlogError && backlogs.length > 0 && (
              <button
                type="button"
                className="backlog-continue"
                onClick={handleContinue}
              >
                Continue Academic Setup
              </button>
            )}
          </form>
        </div>

        {/* Saved Backlogs */}
        <div className="backlog-card">
          <div className="backlog-card-header">
            <div>
              <h2>My Saved Backlogs</h2>
              <p>
                View the subjects you have registered as backlogs.
              </p>
            </div>

            <div className="backlog-icon">
              {backlogs.length}
            </div>
          </div>

          {loadingBacklogs ? (
            <p>Loading saved backlogs...</p>
          ) : backlogError ? (
            <div className="backlog-message error">
              {backlogError}

              <button type="button" onClick={fetchBacklogs}>
                Retry
              </button>
            </div>
          ) : backlogs.length === 0 ? (
            <p>No backlogs have been added yet.</p>
          ) : (
            <div className="saved-backlogs-list">
              {backlogs.map((backlog) => (
                <div
                  className="saved-backlog-item"
                  key={backlog.id}
                >
                  <div>
                    <h3>
                      {backlog.subjectCode} - {backlog.subjectName}
                    </h3>

                    <p>
                      Total Attempts: {backlog.totalAttempts}
                    </p>

                    <p>
                      Added: {backlog.backlogCreatedDate || 'Not available'}
                    </p>

                    {!backlog.active && (
                      <p>
                        Cleared: {backlog.backlogClearedDate || 'Not available'}
                      </p>
                    )}
                  </div>

                  <span
                    className={
                      backlog.active
                        ? 'backlog-status active'
                        : 'backlog-status cleared'
                    }
                  >
                    {backlog.active ? 'Active' : 'Cleared'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="backlog-card backlog-info-card">
          <div className="backlog-card-header">
            <div>
              <h2>Backlog recovery</h2>
              <p>
                Keep your backlog information updated so
                ClearPath can help you plan your recovery.
              </p>
            </div>
          </div>

          <div className="backlog-info-list">
            <div className="backlog-info-item">
              <span className="info-number">01</span>

              <div>
                <h3>Identify the subject</h3>
                <p>Add the subject that you need to clear.</p>
              </div>
            </div>

            <div className="backlog-info-item">
              <span className="info-number">02</span>

              <div>
                <h3>Record your attempts</h3>
                <p>Enter how many times you have attempted the subject.</p>
              </div>
            </div>

            <div className="backlog-info-item">
              <span className="info-number">03</span>

              <div>
                <h3>Keep it updated</h3>
                <p>Mark the backlog as active while it is still pending.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Backlogs
