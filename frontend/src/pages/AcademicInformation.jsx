
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

function AcademicInformation() {
  const navigate = useNavigate()

  const [profile, setProfile] = useState({
    branch: '',
    currentSemester: '',
    cgpa: '',
  })

  const [profileLoading, setProfileLoading] = useState(false)
  const [profileFetchLoading, setProfileFetchLoading] = useState(true)
  const [profileError, setProfileError] = useState('')
  const [profileSuccess, setProfileSuccess] = useState('')

  // Completion status is derived from backend records
  const [completed, setCompleted] = useState({
    profile: false,
    backlog: false,
    examAttempt: false,
  })

  // Fetch all academic onboarding information
  useEffect(() => {
    const fetchAcademicInformation = async () => {
      setProfileFetchLoading(true)
      setProfileError('')

      try {
        const [profileResult, backlogResult, attemptsResult] =
          await Promise.allSettled([
            api.get('/api/student/profile'),
            api.get('/api/student/backlogs'),
            api.get('/api/student/exam-attempts'),
          ])

        // Academic profile
        if (profileResult.status === 'fulfilled') {
          const response = profileResult.value.data

          if (response?.success && response.data) {
            const savedProfile = response.data

            setProfile({
              branch: savedProfile.branch || '',
              currentSemester: String(
                savedProfile.currentSemester ?? ''
              ),
              cgpa: String(savedProfile.cgpa ?? ''),
            })

            setCompleted((current) => ({
              ...current,
              profile: true,
            }))

            setProfileSuccess(
              'Academic profile loaded successfully.'
            )
          }
        } else {
          const error = profileResult.reason

          if (error.response?.status === 404) {
            setProfile({
              branch: '',
              currentSemester: '',
              cgpa: '',
            })

            setCompleted((current) => ({
              ...current,
              profile: false,
            }))
          } else {
            console.error('Academic profile error:', error)

            setProfileError(
              error.response?.data?.message ||
              'Unable to load academic profile.'
            )
          }
        }

        // Backlog records
        if (backlogResult.status === 'fulfilled') {
          const response = backlogResult.value.data

          if (response?.success) {
            const backlogs = response.data || []

            setCompleted((current) => ({
              ...current,
              backlog: backlogs.length > 0,
            }))
          } else {
            console.error('Unable to retrieve backlog records.')
          }
        } else {
          console.error(
            'Backlog loading error:',
            backlogResult.reason
          )
        }

        // Exam attempt records
        if (attemptsResult.status === 'fulfilled') {
          const response = attemptsResult.value.data

          if (response?.success) {
            const attempts = response.data || []

            setCompleted((current) => ({
              ...current,
              examAttempt: attempts.length > 0,
            }))
          } else {
            console.error('Unable to retrieve exam attempts.')
          }
        } else {
          console.error(
            'Exam attempts loading error:',
            attemptsResult.reason
          )
        }
      } catch (error) {
        console.error(
          'Academic information loading error:',
          error
        )

        setProfileError(
          'Unable to load academic information. Please try again.'
        )
      } finally {
        setProfileFetchLoading(false)
      }
    }

    fetchAcademicInformation()
  }, [])

  // Handle academic profile input changes
  const handleProfileChange = (event) => {
    const { name, value } = event.target

    setProfile((current) => ({
      ...current,
      [name]: value,
    }))
  }

  // Save academic profile
  const handleProfileSubmit = async (event) => {
    event.preventDefault()

    setProfileError('')
    setProfileSuccess('')

    const payload = {
      branch: profile.branch.trim(),
      currentSemester: Number(profile.currentSemester),
      cgpa: Number(profile.cgpa),
    }

    if (
      !payload.branch ||
      !payload.currentSemester ||
      profile.cgpa === ''
    ) {
      setProfileError(
        'Please enter your branch, semester and CGPA.'
      )
      return
    }

    if (
      payload.currentSemester < 1 ||
      payload.currentSemester > 8
    ) {
      setProfileError('Semester must be between 1 and 8.')
      return
    }

    if (payload.cgpa < 0 || payload.cgpa > 10) {
      setProfileError('CGPA must be between 0 and 10.')
      return
    }

    try {
      setProfileLoading(true)

      const response = await api.post(
        '/api/student/profile',
        payload
      )

      if (!response.data?.success) {
        throw new Error(
          response.data?.message ||
          'Unable to save academic profile.'
        )
      }

      const savedProfile = response.data.data ?? payload

      setProfile({
        branch: savedProfile.branch || payload.branch,
        currentSemester: String(
          savedProfile.currentSemester ?? payload.currentSemester
        ),
        cgpa: String(
          savedProfile.cgpa ?? payload.cgpa
        ),
      })

      setCompleted((current) => ({
        ...current,
        profile: true,
      }))

      setProfileSuccess(
        'Academic profile saved successfully.'
      )
    } catch (error) {
      console.error(
        'Academic profile saving error:',
        error
      )

      setProfileError(
        error.response?.data?.message ||
        error.message ||
        'Unable to save academic profile. Please check your login and try again.'
      )
    } finally {
      setProfileLoading(false)
    }
  }

  // Calculate onboarding progress
  const completedSteps = [
    completed.profile,
    completed.backlog,
    completed.examAttempt,
  ].filter(Boolean).length

  const progressPercentage = (completedSteps / 3) * 100

  const handleBacklog = () => {
    navigate('/backlogs')
  }

  const handleExamAttempt = () => {
    navigate('/exam-attempts')
  }

  const handleContinue = () => {
    if (
      !completed.profile ||
      !completed.backlog ||
      !completed.examAttempt ||
      profileFetchLoading
    ) {
      return
    }

    navigate('/dashboard')
  }

  return (
    <div className="academic-information-page">
      <div className="academic-information-container">

        <div className="academic-information-header">
          <p className="academic-information-eyebrow">
            ACADEMIC SETUP
          </p>

          <h1>Complete your academic information</h1>

          <p>
            Provide your academic details so ClearPath can
            understand your current situation and generate
            meaningful recovery insights.
          </p>
        </div>

        <div className="academic-progress-card">
          <div className="academic-progress-top">
            <div>
              <span>ACADEMIC SETUP</span>

              <h2>
                {completedSteps === 3
                  ? 'Setup complete'
                  : 'Complete your information'}
              </h2>
            </div>

            <strong>{completedSteps} / 3</strong>
          </div>

          <div className="academic-progress-bar">
            <div
              className="academic-progress-fill"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <p>
            {completedSteps === 3
              ? 'Your academic information is complete. You can now access your dashboard.'
              : 'Complete all academic information before entering your dashboard.'}
          </p>
        </div>

        <div className="academic-steps">

          {/* STEP 1 - PROFILE */}
          <div
            className={`academic-step ${
              completed.profile ? 'completed' : ''
            }`}
          >
            <div className="academic-step-number">
              {profileFetchLoading
                ? '...'
                : completed.profile
                  ? '✓'
                  : '1'}
            </div>

            <div className="academic-step-content">
              <div className="academic-step-title">
                <h3>Basic Academic Profile</h3>

                {completed.profile && (
                  <span className="academic-completed-badge">
                    Completed
                  </span>
                )}
              </div>

              <p>
                Save your branch, current semester and CGPA to your ClearPath account.
              </p>

              {profileFetchLoading ? (
                <p>Loading your saved academic profile...</p>
              ) : !completed.profile ? (
                <form
                  className="academic-profile-form"
                  onSubmit={handleProfileSubmit}
                >
                  <label>
                    Branch
                    <input
                      name="branch"
                      value={profile.branch}
                      onChange={handleProfileChange}
                      placeholder="e.g. Computer Science and Engineering"
                      required
                    />
                  </label>

                  <label>
                    Current semester
                    <select
                      name="currentSemester"
                      value={profile.currentSemester}
                      onChange={handleProfileChange}
                      required
                    >
                      <option value="">Select semester</option>

                      {[1, 2, 3, 4, 5, 6, 7, 8].map(
                        (semester) => (
                          <option
                            key={semester}
                            value={semester}
                          >
                            {semester}
                          </option>
                        )
                      )}
                    </select>
                  </label>

                  <label>
                    Current CGPA
                    <input
                      name="cgpa"
                      type="number"
                      min="0"
                      max="10"
                      step="0.01"
                      value={profile.cgpa}
                      onChange={handleProfileChange}
                      placeholder="e.g. 7.5"
                      required
                    />
                  </label>

                  {profileError && (
                    <p className="form-error">
                      {profileError}
                    </p>
                  )}

                  {profileSuccess && (
                    <p className="form-success">
                      {profileSuccess}
                    </p>
                  )}

                  <button
                    className="academic-step-button"
                    type="submit"
                    disabled={profileLoading}
                  >
                    {profileLoading
                      ? 'Saving...'
                      : 'Save Academic Profile'}
                  </button>
                </form>
              ) : (
                <div>
                  <p className="form-success">
                    {profileSuccess || 'Academic profile saved.'}
                  </p>

                  <div className="academic-saved-profile">
                    <p>
                      <strong>Branch:</strong> {profile.branch}
                    </p>

                    <p>
                      <strong>Current Semester:</strong>{' '}
                      {profile.currentSemester}
                    </p>

                    <p>
                      <strong>CGPA:</strong> {profile.cgpa}
                    </p>
                  </div>
                </div>
              )}

              {profileError && !profileFetchLoading && (
                <p className="form-error">
                  {profileError}
                </p>
              )}
            </div>
          </div>

          {/* STEP 2 - BACKLOG */}
          <div
            className={`academic-step ${
              completed.backlog ? 'completed' : ''
            }`}
          >
            <div className="academic-step-number">
              {completed.backlog ? '✓' : '2'}
            </div>

            <div className="academic-step-content">
              <div className="academic-step-title">
                <h3>Add Your Backlogs</h3>

                {completed.backlog && (
                  <span className="academic-completed-badge">
                    Completed
                  </span>
                )}
              </div>

              <p>
                Tell ClearPath which subjects you need to
                clear and how many attempts you have made.
              </p>

              <button
                className="academic-step-button"
                onClick={handleBacklog}
              >
                {completed.backlog
                  ? 'Manage Backlogs'
                  : 'Add Backlogs'}
              </button>
            </div>
          </div>

          {/* STEP 3 - EXAM ATTEMPTS */}
          <div
            className={`academic-step ${
              completed.examAttempt ? 'completed' : ''
            }`}
          >
            <div className="academic-step-number">
              {completed.examAttempt ? '✓' : '3'}
            </div>

            <div className="academic-step-content">
              <div className="academic-step-title">
                <h3>Record Exam Attempts</h3>

                {completed.examAttempt && (
                  <span className="academic-completed-badge">
                    Completed
                  </span>
                )}
              </div>

              <p>
                Add your examination attempts and marks so
                ClearPath can analyze your academic performance.
              </p>

              <button
                className="academic-step-button"
                onClick={handleExamAttempt}
              >
                {completed.examAttempt
                  ? 'Manage Exam Attempts'
                  : 'Add Exam Attempts'}
              </button>
            </div>
          </div>
        </div>

        <div className="academic-purpose-card">
          <div className="academic-purpose-icon">✦</div>

          <div>
            <h3>Why do we need this information?</h3>

            <p>
              ClearPath uses your academic information to
              calculate your performance, identify academic
              risks, understand backlogs and generate
              personalized recovery recommendations.
            </p>
          </div>
        </div>

        <div className="academic-information-footer">
          <button
            className="academic-dashboard-button"
            onClick={handleContinue}
            disabled={
              profileFetchLoading ||
              !completed.profile ||
              !completed.backlog ||
              !completed.examAttempt
            }
          >
            {completedSteps === 3
              ? 'Continue to Dashboard'
              : 'Complete All Steps'}
          </button>

          <p>
            {completedSteps === 3
              ? 'Your academic setup is complete.'
              : 'Complete your backlog and exam attempt information to continue.'}
          </p>
        </div>

      </div>
    </div>
  )
}

export default AcademicInformation
