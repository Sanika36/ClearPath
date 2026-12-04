
import { useEffect, useState } from 'react'
import api from '../api/axios'

function Analytics() {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await api.get('/api/analytics')

        const result = response.data

        console.log('Analytics response:', result)

        if (result.success === false) {
          throw new Error(
            result.message || 'Unable to load analytics'
          )
        }

        setAnalytics(result.data)

      } catch (err) {
        console.error('Analytics error:', err)

        setError(
          err.response?.data?.message ||
          err.message ||
          'Unable to load analytics'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Analyzing your academic performance...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <h2>Unable to load analytics</h2>
        <p>{error}</p>
      </div>
    )
  }

  if (!analytics) {
    return null
  }

  return (
    <div className="dashboard">

      {/* HEADER */}

      <div className="dashboard-header">

        <div>
          <p className="dashboard-eyebrow">
            ACADEMIC ANALYTICS
          </p>

          <h1>Performance Insights</h1>

          <p className="dashboard-subtitle">
            A deeper analysis of your academic performance, risk and recovery progress.
          </p>
        </div>

        <div
          className={`risk-badge ${analytics.academicRiskLevel?.toLowerCase()}`}
        >
          {analytics.academicRiskLevel} RISK
        </div>

      </div>


      {/* ACADEMIC HEALTH */}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Academic Health</h2>
            <p>
              Overall assessment based on your current academic record
            </p>
          </div>
        </div>

        <div className="performance-content">

          <div className="performance-score">
            {analytics.performanceIndex}
          </div>

          <div>
            <span className="performance-label">
              Performance Index
            </span>

            <span className="category-badge">
              {analytics.performanceCategory}
            </span>
          </div>

        </div>

      </div>


      {/* PERFORMANCE BREAKDOWN */}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Performance Breakdown</h2>
            <p>
              Key indicators contributing to your academic performance
            </p>
          </div>
        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <span className="stat-label">
              CGPA
            </span>

            <strong>
              {analytics.cgpa}
            </strong>

            <span className="stat-description">
              Cumulative academic score
            </span>
          </div>


          <div className="stat-card">
            <span className="stat-label">
              Average Marks
            </span>

            <strong>
              {analytics.averageMarks}%
            </strong>

            <span className="stat-description">
              Overall marks performance
            </span>
          </div>


          <div className="stat-card">
            <span className="stat-label">
              Pass Rate
            </span>

            <strong>
              {analytics.passPercentage}%
            </strong>

            <span className="stat-description">
              Examination success rate
            </span>
          </div>


          <div className="stat-card">
            <span className="stat-label">
              Pass Probability
            </span>

            <strong>
              {analytics.passProbability?.probability}%
            </strong>

            <span className="stat-description">
              Estimated future success
            </span>
          </div>

        </div>

      </div>


      {/* RISK ANALYSIS */}

      <div className="dashboard-two-column">

        <div className="dashboard-card">

          <div className="card-header">
            <div>
              <h2>Risk Analysis</h2>

              <p>
                Current assessment of your academic risk
              </p>
            </div>
          </div>

          <div className="risk-content">

            <span
              className={`risk-badge ${analytics.academicRiskLevel?.toLowerCase()}`}
            >
              {analytics.academicRiskLevel}
            </span>

            <p>
              {analytics.academicRiskReason}
            </p>

          </div>

        </div>


        {/* PASS PROBABILITY */}

        <div className="dashboard-card">

          <div className="card-header">
            <div>
              <h2>Pass Probability</h2>

              <p>
                Estimated academic success probability
              </p>
            </div>
          </div>

          <div className="probability">

            <strong>
              {analytics.passProbability?.probability}%
            </strong>

            <span className="probability-level">
              {analytics.passProbability?.probabilityLevel}
            </span>

            <p>
              {analytics.passProbability?.reason}
            </p>

          </div>

        </div>

      </div>


      {/* SUBJECT ANALYSIS */}

      <div className="dashboard-card">

        <div className="card-header">

          <div>
            <h2>Subject Analysis</h2>

            <p>
              Subjects requiring academic improvement
            </p>
          </div>

        </div>


        {analytics.weakSubjectResponses?.length > 0 ? (

          <div className="weak-subjects">

            {analytics.weakSubjectResponses.map((subject, index) => (

              <div
                className="weak-subject-item"
                key={index}
              >

                <div>
                  <h3>
                    {subject.subjectName}
                  </h3>

                  <p>
                    Semester {subject.semester}
                    {' · '}
                    {subject.attempts} attempts
                  </p>
                </div>


                <div className="marks">

                  <strong>
                    {subject.latestMarks}
                  </strong>

                  <span>
                    Latest Marks
                  </span>

                </div>


                <div className="marks">

                  <strong>
                    {subject.highestMarks}
                  </strong>

                  <span>
                    Highest Marks
                  </span>

                </div>


                <div className="marks">

                  <strong>
                    +{subject.improvement}
                  </strong>

                  <span>
                    Improvement
                  </span>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="empty-state">

            <strong>
              No weak subjects identified
            </strong>

            <p>
              The system currently has no subjects requiring additional attention.
            </p>

          </div>

        )}

      </div>


      {/* STUDY PLAN */}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Personalized Study Plan</h2>

            <p>
              Recommended weekly study allocation for weak subjects
            </p>
          </div>
        </div>

        {analytics.studyPlan?.length > 0 ? (

          <div className="weak-subjects">

            {analytics.studyPlan.map((item, index) => (

              <div className="weak-subject-item" key={index}>

                <div>
                  <h3>{item.subjectName}</h3>
                  <p>{item.reason}</p>
                </div>

                <div className="marks">
                  <strong>{item.recommendedHoursPerWeek}</strong>
                  <span>Hours / Week</span>
                </div>

                <div className="marks">
                  <strong>{item.priority}</strong>
                  <span>Priority</span>
                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="empty-state">
            <strong>No study plan available</strong>

            <p>
              Study recommendations will appear when weak subjects are identified.
            </p>
          </div>

        )}

      </div>


      {/* RECOMMENDATIONS */}

      <div className="dashboard-card">

        <div className="card-header">

          <div>
            <h2>Academic Recommendations</h2>

            <p>
              Actions suggested based on your academic analysis
            </p>
          </div>

        </div>


        {analytics.recommendations?.length > 0 ? (

          <div className="recommendation-list">

            {analytics.recommendations.map((item, index) => (

              <div
                className="recommendation-item"
                key={index}
              >

                <span className="recommendation-number">
                  {index + 1}
                </span>

                <p>
                  {item}
                </p>

              </div>

            ))}

          </div>

        ) : (

          <p className="empty-state">
            No recommendations available.
          </p>

        )}

      </div>


      {/* RECOVERY ANALYSIS */}

      {analytics.recoveryRoadmap && (

        <div className="dashboard-card roadmap-card">

          <div className="card-header">

            <div>

              <h2>
                Recovery Analysis
              </h2>

              <p>
                Estimated path for improving your academic standing
              </p>

            </div>

          </div>


          <div className="roadmap-grid">

            <div>
              <span>
                Estimated Recovery
              </span>

              <strong>
                {analytics.recoveryRoadmap.estimatedSemesters}
              </strong>

              <span>
                semesters
              </span>
            </div>


            <div>
              <span>
                Subjects / Semester
              </span>

              <strong>
                {analytics.recoveryRoadmap.recommendedSubjectsPerSemester}
              </strong>
            </div>


            <div>
              <span>
                Target Study Time
              </span>

              <strong>
                {analytics.recoveryRoadmap.targetStudyHoursPerWeek}
              </strong>

              <span>
                hours / week
              </span>
            </div>


            <div>
              <span>
                Recovery Difficulty
              </span>

              <strong>
                {analytics.recoveryRoadmap.recoveryDifficulty}
              </strong>
            </div>

          </div>


          <div className="roadmap-strategy">

            <span>
              Recommended Strategy
            </span>

            <p>
              {analytics.recoveryRoadmap.strategy}
            </p>

          </div>

        </div>

      )}

    </div>
  )
}

export default Analytics
