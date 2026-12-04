import { useEffect, useState } from 'react'
import { getDashboard } from '../api/dashboardApi'

function Dashboard() {
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getDashboard()

        console.log('Dashboard response:', response)

        /*
         * Backend response:
         *
         * {
         *   success: true,
         *   message: "...",
         *   data: {
         *      studentName: "...",
         *      cgpa: 8.42,
         *      ...
         *   }
         * }
         *
         * Depending on dashboardApi.js, response can be:
         * 1. Axios response
         * 2. API envelope
         * 3. Direct dashboard data
         */

        const payload = response?.data ?? response

        if (payload?.success === false) {
          setError(payload.message || 'Unable to load dashboard')
          return
        }

        const dashboardData = payload?.data ?? payload

        setDashboard(dashboardData)
      } catch (err) {
        console.error('Dashboard error:', err)
        setError('Unable to load dashboard data.')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [])

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your academic dashboard...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <h2>Unable to load dashboard</h2>
        <p>{error}</p>
      </div>
    )
  }

  if (!dashboard) {
    return null
  }

  return (
    <div className="dashboard">

      {/* Header */}
      <div className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">ACADEMIC OVERVIEW</p>

          <h1>
            Welcome back, {dashboard.studentName}
          </h1>

          <p className="dashboard-subtitle">
            Here is your current academic performance and recovery overview.
          </p>
        </div>

        <div className="semester-badge">
          Semester {dashboard.currentSemester}
        </div>
      </div>

      {/* Main Stats */}
      <div className="stats-grid">

        <div className="stat-card">
          <span className="stat-label">CGPA</span>

          <strong>
            {dashboard.cgpa ?? '—'}
          </strong>

          <span className="stat-description">
            Current cumulative performance
          </span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Average Marks</span>

          <strong>
            {dashboard.averageMarks ?? 0}%
          </strong>

          <span className="stat-description">
            Overall academic average
          </span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Pass Percentage</span>

          <strong>
            {dashboard.passPercentage ?? 0}%
          </strong>

          <span className="stat-description">
            Examination success rate
          </span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Active Backlogs</span>

          <strong>
            {dashboard.activeBacklogs ?? 0}
          </strong>

          <span className="stat-description">
            Subjects requiring attention
          </span>
        </div>

      </div>

      {/* Performance + Risk */}
      <div className="dashboard-two-column">

        {/* Performance */}
        <div className="dashboard-card">

          <div className="card-header">
            <div>
              <h2>Performance</h2>

              <p>
                Your current academic performance index
              </p>
            </div>
          </div>

          <div className="performance-content">

            <div className="performance-score">
              {dashboard.performanceIndex ?? 0}
            </div>

            <div>
              <span className="performance-label">
                Performance Category
              </span>

              <span className="category-badge">
                {dashboard.performanceCategory ?? 'N/A'}
              </span>
            </div>

          </div>

        </div>

        {/* Academic Risk */}
        <div className="dashboard-card">

          <div className="card-header">
            <div>
              <h2>Academic Risk</h2>

              <p>
                Current academic risk assessment
              </p>
            </div>
          </div>

          <div className="risk-content">

            <span
              className={`risk-badge ${
                dashboard.academicRiskLevel?.toLowerCase() || ''
              }`}
            >
              {dashboard.academicRiskLevel ?? 'N/A'}
            </span>

            <p>
              Based on your current academic performance and backlog status.
            </p>

          </div>

        </div>

      </div>

      {/* Study Plan */}
      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Recommended Study Plan</h2>

            <p>
              Subjects that need your attention
            </p>
          </div>
        </div>

        {dashboard.studyPlan?.length > 0 ? (

          <div className="study-plan-list">

            {dashboard.studyPlan.map((item, index) => (

              <div
                className="study-plan-item"
                key={index}
              >

                <div>
                  <h3>
                    {item.subjectName}
                  </h3>

                  <p>
                    {item.reason}
                  </p>
                </div>

                <div className="study-plan-meta">

                  <span>
                    {item.recommendedHoursPerWeek} hrs/week
                  </span>

                  <span
                    className={`priority ${
                      item.priority?.toLowerCase() || ''
                    }`}
                  >
                    {item.priority}
                  </span>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <p className="empty-state">
            No study plan available.
          </p>

        )}

      </div>

      {/* Weak Subjects */}
      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Weak Subjects</h2>

            <p>
              Subjects where improvement is needed
            </p>
          </div>
        </div>

        {dashboard.weakSubjects?.length > 0 ? (

          <div className="weak-subjects">

            {dashboard.weakSubjects.map((subject, index) => (

              <div
                className="weak-subject-item"
                key={index}
              >

                <div>
                  <h3>
                    {subject.subjectName}
                  </h3>

                  <p>
                    Semester {subject.semester} · {subject.attempts} attempts
                  </p>
                </div>

                <div className="marks">

                  <strong>
                    {subject.latestMarks ?? 'N/A'}
                    
                  </strong>

                  <span>
                    Latest marks
                  </span>

                </div>

                <div className="marks">

                  <strong>
                    +{subject.improvement ?? 'N/A'}
                  </strong>

                  <span>
                    Improvement
                  </span>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <p className="empty-state">
            No weak subjects identified.
          </p>

        )}

      </div>

      {/* Recommendations + Pass Probability */}
      <div className="dashboard-two-column">

        {/* Recommendations */}
        <div className="dashboard-card">

          <div className="card-header">
            <div>
              <h2>Recommendations</h2>

              <p>
                Personalized academic guidance
              </p>
            </div>
          </div>

          {dashboard.recommendations?.length > 0 ? (

            <div className="recommendation-list">

              {dashboard.recommendations.map(
                (recommendation, index) => (

                  <div
                    className="recommendation-item"
                    key={index}
                  >

                    <span className="recommendation-number">
                      {index + 1}
                    </span>

                    <p>
                      {recommendation}
                    </p>

                  </div>

                )
              )}

            </div>

          ) : (

            <p className="empty-state">
              No recommendations available.
            </p>

          )}

        </div>

        {/* Pass Probability */}
        <div className="dashboard-card">

          <div className="card-header">
            <div>
              <h2>Pass Probability</h2>

              <p>
                Estimated probability based on current performance
              </p>
            </div>
          </div>

          <div className="probability">

            <strong>
              {dashboard.passProbability?.probability ?? 0}%
            </strong>

            <span className="probability-level">
              {dashboard.passProbability?.probabilityLevel ?? 'N/A'}
            </span>

            <p>
              {dashboard.passProbability?.reason ||
                'No probability analysis available.'}
            </p>

          </div>

        </div>

      </div>

      {/* Recovery Roadmap */}
      {dashboard.recoveryRoadmap && (

        <div className="dashboard-card roadmap-card">

          <div className="card-header">
            <div>
              <h2>Recovery Roadmap</h2>

              <p>
                Your recommended path toward academic recovery
              </p>
            </div>
          </div>

          <div className="roadmap-grid">

            <div>
              <span>
                Estimated Semesters
              </span>

              <strong>
                {dashboard.recoveryRoadmap.estimatedSemesters}
              </strong>
            </div>

            <div>
              <span>
                Subjects / Semester
              </span>

              <strong>
                {dashboard.recoveryRoadmap.recommendedSubjectsPerSemester}
              </strong>
            </div>

            <div>
              <span>
                Study Hours / Week
              </span>

              <strong>
                {dashboard.recoveryRoadmap.targetStudyHoursPerWeek}
              </strong>
            </div>

            <div>
              <span>
                Difficulty
              </span>

              <strong>
                {dashboard.recoveryRoadmap.recoveryDifficulty}
              </strong>
            </div>

          </div>

          <div className="roadmap-strategy">

            <span>
              Recommended Strategy
            </span>

            <p>
              {dashboard.recoveryRoadmap.strategy}
            </p>

          </div>

        </div>

      )}

    </div>
  )
}

export default Dashboard