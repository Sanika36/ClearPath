
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

function ExamAttempts() {
  const navigate = useNavigate()

  const [subjects, setSubjects] = useState([])
  const [subjectsLoading, setSubjectsLoading] = useState(true)

  const [examAttempts, setExamAttempts] = useState([])
  const [attemptsLoading, setAttemptsLoading] = useState(true)
  const [attemptsError, setAttemptsError] = useState('')

  const [formData, setFormData] = useState({
    subjectId: '',
    attemptNumber: 1,
    internalMarks: '',
    externalMarks: '',
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  // Fetch exam attempts belonging to the logged-in student
  const fetchExamAttempts = async () => {
    try {
      setAttemptsLoading(true)
      setAttemptsError('')

      const response = await api.get('/api/student/exam-attempts')

      if (response.data?.success) {
        setExamAttempts(response.data.data || [])
      } else {
        setAttemptsError('Unable to load exam attempts.')
      }
    } catch (error) {
      console.error('Exam attempts loading error:', error)

      setAttemptsError(
        error.response?.data?.message ||
        'Unable to load exam attempts.'
      )
    } finally {
      setAttemptsLoading(false)
    }
  }

  // Load subjects and saved exam attempts
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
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
        setSubjectsLoading(false)
      }
    }

    fetchSubjects()
    fetchExamAttempts()
  }, [])

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Record a new examination attempt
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
      !formData.attemptNumber ||
      Number(formData.attemptNumber) < 1
    ) {
      setMessage('Attempt number must be at least 1.')
      setMessageType('error')
      return
    }

    if (
      formData.internalMarks === '' ||
      Number(formData.internalMarks) < 0
    ) {
      setMessage('Please enter valid internal marks.')
      setMessageType('error')
      return
    }

    if (
      formData.externalMarks === '' ||
      Number(formData.externalMarks) < 0
    ) {
      setMessage('Please enter valid external marks.')
      setMessageType('error')
      return
    }

    try {
      setLoading(true)

      const response = await api.post(
        '/api/student/exam-attempts',
        {
          subjectId: Number(formData.subjectId),
          attemptNumber: Number(formData.attemptNumber),
          internalMarks: Number(formData.internalMarks),
          externalMarks: Number(formData.externalMarks),
        }
      )

      if (response.data?.success) {
        setMessage(
          response.data.message ||
          'Exam attempt recorded successfully.'
        )

        setMessageType('success')

        setFormData({
          subjectId: '',
          attemptNumber: 1,
          internalMarks: '',
          externalMarks: '',
        })

        // Refresh saved attempts from backend
        await fetchExamAttempts()
      } else {
        setMessage(
          response.data?.message ||
          'Unable to record exam attempt.'
        )

        setMessageType('error')
      }
    } catch (error) {
      console.error('Exam attempt error:', error)

      setMessage(
        error.response?.data?.message ||
        'Unable to record exam attempt.'
      )

      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  // Continue to academic information
  const handleContinue = () => {
    navigate('/academic-information')
  }

  return (
    <div className="exam-attempts-page">

      <div className="exam-attempts-header">
        <div>
          <p className="exam-attempts-eyebrow">
            ACADEMIC PERFORMANCE
          </p>

          <h1>Exam Attempts</h1>

          <p>
            Record your examination attempts and marks so
            ClearPath can analyze your academic performance.
          </p>
        </div>

        <div className="exam-attempts-summary">
          <span>EXAM RECORD</span>
          <strong>Track your performance</strong>
        </div>
      </div>

      <div className="exam-attempts-content">

        {/* Record Exam Attempt */}
        <div className="exam-attempt-card">

          <div className="exam-attempt-card-header">
            <div>
              <h2>Record an exam attempt</h2>
              <p>
                Enter the marks obtained in an examination
                attempt for a subject.
              </p>
            </div>

            <div className="exam-attempt-icon">✓</div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="exam-attempt-form"
          >

            <div className="exam-attempt-form-group">
              <label htmlFor="subjectId">
                Select Subject
              </label>

              <select
                id="subjectId"
                name="subjectId"
                className="exam-attempt-select"
                value={formData.subjectId}
                onChange={handleChange}
                required
                disabled={subjectsLoading || subjects.length === 0}
              >
                <option value="">
                  {subjectsLoading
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

              <span className="exam-attempt-help">
                Select the subject for this examination attempt.
              </span>
            </div>

            <div className="exam-attempt-form-group">
              <label htmlFor="attemptNumber">
                Attempt Number
              </label>

              <input
                id="attemptNumber"
                name="attemptNumber"
                type="number"
                min="1"
                value={formData.attemptNumber}
                onChange={handleChange}
                required
              />

              <span className="exam-attempt-help">
                Enter the examination attempt number.
              </span>
            </div>

            <div className="exam-marks-row">

              <div className="exam-attempt-form-group">
                <label htmlFor="internalMarks">
                  Internal Marks
                </label>

                <input
                  id="internalMarks"
                  name="internalMarks"
                  type="number"
                  min="0"
                  value={formData.internalMarks}
                  onChange={handleChange}
                  placeholder="e.g. 10"
                  required
                />

                <span className="exam-attempt-help">
                  Marks obtained in internal assessment.
                </span>
              </div>

              <div className="exam-attempt-form-group">
                <label htmlFor="externalMarks">
                  External Marks
                </label>

                <input
                  id="externalMarks"
                  name="externalMarks"
                  type="number"
                  min="0"
                  value={formData.externalMarks}
                  onChange={handleChange}
                  placeholder="e.g. 40"
                  required
                />

                <span className="exam-attempt-help">
                  Marks obtained in external examination.
                </span>
              </div>

            </div>

            {message && (
              <div
                className={`exam-attempt-message ${messageType}`}
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              className="exam-attempt-submit"
              disabled={
                loading ||
                subjectsLoading ||
                subjects.length === 0
              }
            >
              {loading
                ? 'Recording attempt...'
                : 'Record Exam Attempt'}
            </button>

          </form>
        </div>

        {/* Saved Exam Attempts */}
        <div className="exam-attempt-card">

          <div className="exam-attempt-card-header">
            <div>
              <h2>My Exam Attempts</h2>
              <p>
                View your previously recorded examination results.
              </p>
            </div>

            <div className="exam-attempt-icon">
              {examAttempts.length}
            </div>
          </div>

          {attemptsLoading ? (
            <p className="empty-state">
              Loading exam attempts...
            </p>
          ) : attemptsError ? (
            <div className="exam-error">
              {attemptsError}

              <button
                type="button"
                onClick={fetchExamAttempts}
              >
                Retry
              </button>
            </div>
          ) : examAttempts.length === 0 ? (
            <p className="empty-state">
              No exam attempts recorded yet.
            </p>
          ) : (
            <div className="saved-exam-attempts">
              {examAttempts.map((attempt) => (
                <div
                  className="saved-exam-attempt-item"
                  key={attempt.id}
                >
                  <div className="saved-exam-attempt-details">
                    <h3>{attempt.subjectCode}</h3>

                    <p>
                      Attempt Number: {attempt.attemptNumber}
                    </p>

                    <p>
                      Total Marks: {attempt.totalMarks}
                    </p>
                  </div>

                  <span
                    className={
                      attempt.passed
                        ? 'exam-attempt-status passed'
                        : 'exam-attempt-status failed'
                    }
                  >
                    {attempt.passed ? 'Passed' : 'Failed'}
                  </span>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Information Card */}
        <div className="exam-attempt-card exam-attempt-info-card">

          <div className="exam-attempt-card-header">
            <div>
              <h2>Why record exam attempts?</h2>
              <p>
                Your examination history helps ClearPath
                understand your academic performance.
              </p>
            </div>
          </div>

          <div className="exam-attempt-info-list">

            <div className="exam-attempt-info-item">
              <span className="exam-info-number">01</span>

              <div>
                <h3>Track your attempts</h3>
                <p>
                  Keep a record of how many times you have
                  appeared for a subject.
                </p>
              </div>
            </div>

            <div className="exam-attempt-info-item">
              <span className="exam-info-number">02</span>

              <div>
                <h3>Record your marks</h3>
                <p>
                  Add your internal and external examination
                  marks for better academic analysis.
                </p>
              </div>
            </div>

            <div className="exam-attempt-info-item">
              <span className="exam-info-number">03</span>

              <div>
                <h3>Improve your insights</h3>
                <p>
                  ClearPath can use your performance data
                  to generate meaningful recommendations.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Continue Button */}
      {!attemptsLoading &&
        !attemptsError &&
        examAttempts.length > 0 && (
          <div className="exam-attempts-footer">
            <button
              type="button"
              className="exam-attempt-continue"
              onClick={handleContinue}
            >
              Continue to Academic Information
            </button>

            <p>
              You can continue managing your examination
              records from the dashboard.
            </p>
          </div>
        )}

    </div>
  )
}

export default ExamAttempts
