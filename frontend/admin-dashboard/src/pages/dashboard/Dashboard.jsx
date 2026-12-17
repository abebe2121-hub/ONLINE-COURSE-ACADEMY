
import { useState } from 'react';

const stats = [
  { title: 'Total Courses', value: '0', icon: '📚' },
  { title: 'Total Students', value: '0', icon: '👨‍🎓' },
  { title: 'Enrollments', value: '0', icon: '📝' },
  { title: 'Certificates', value: '0', icon: '🏆' },
];

const phases = [
  {
    number: '01',
    title: 'Web Development Foundations',
    description: 'Internet, HTML, CSS and portfolio development.',
  },
  {
    number: '02',
    title: 'JavaScript Programming',
    description: 'JavaScript fundamentals, algorithms and OOP.',
  },
  {
    number: '03',
    title: 'Full-Stack Technologies',
    description: 'Git, React, Node, Express and MySQL.',
  },
  {
    number: '04',
    title: 'Real-World Projects',
    description: 'Build, test and deploy a complete application.',
  },
];

function Dashboard() {
  const [selectedPhase, setSelectedPhase] = useState(null);

  return (
    <section className="dashboard-content">
      <div className="welcome-section">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Dashboard Overview</h1>
          <p>Welcome to your Online Course Academy administration panel.</p>
        </div>

        <span className="welcome-icon">🎓</span>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.title}>
            <div className="stat-icon">{stat.icon}</div>
            <p>{stat.title}</p>
            <h2>{stat.value}</h2>
            <small>Awaiting live platform data</small>
          </article>
        ))}
      </div>

      <section className="dashboard-panel">
        <div className="panel-heading">
          <div>
            <h2>Full-Stack Web Development</h2>
            <p>Your first academy course and its four learning phases.</p>
          </div>

          <span className="status-badge">4 Phases</span>
        </div>

        <div className="phase-list">
          {phases.map((phase) => (
            <article className="phase-card" key={phase.number}>
              <div className="phase-number">{phase.number}</div>

              <div className="phase-details">
                <h3>{phase.title}</h3>
                <p>{phase.description}</p>
              </div>

              <button
                className="phase-button"
                onClick={() =>
                  setSelectedPhase(
                    selectedPhase === phase.number
                      ? null
                      : phase.number
                  )
                }
              >
                {selectedPhase === phase.number ? 'Close' : 'Details'}
              </button>

              {selectedPhase === phase.number && (
                <div className="phase-expanded">
                  Phase {phase.number} is part of the Full-Stack Web
                  Development curriculum. You will manage its modules
                  and lessons from the admin panel.
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="dashboard-panel activity-panel">
        <h2>Getting Started</h2>
        <p>
          Create your Full-Stack Web Development course, publish it,
          and then add its four phases, modules, and lessons.
        </p>
      </section>
    </section>
  );
}

export default Dashboard;
