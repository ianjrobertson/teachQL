import React from 'react';
import { Trophy, Target, Clock, CheckCircle } from 'lucide-react';

export const Progress: React.FC = () => {
  const stats = {
    lessonsCompleted: 2,
    totalLessons: 12,
    timeSpent: 45,
    queriesWritten: 18,
    badgesEarned: 3
  };

  const badges = [
    { id: 'first-query', name: 'First Query', icon: '🎯', earned: true },
    { id: 'join-master', name: 'JOIN Master', icon: '🔗', earned: true },
    { id: 'aggregator', name: 'Aggregator', icon: '📊', earned: true },
    { id: 'speed-demon', name: 'Speed Demon', icon: '⚡', earned: false },
    { id: 'perfectionist', name: 'Perfectionist', icon: '💎', earned: false }
  ];

  const recentActivity = [
    { date: '2025-08-14', activity: 'Completed "WHERE Filtering" lesson', type: 'lesson' },
    { date: '2025-08-13', activity: 'Practiced JOIN operations', type: 'practice' },
    { date: '2025-08-12', activity: 'Earned "JOIN Master" badge', type: 'badge' },
    { date: '2025-08-11', activity: 'Started "Basic Concepts" module', type: 'lesson' }
  ];

  return (
    <div className="progress">
      <div className="progress-header">
        <h1>Your Learning Progress</h1>
        <p>Track your SQL learning journey</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Target />
          </div>
          <div className="stat-content">
            <h3>{stats.lessonsCompleted}/{stats.totalLessons}</h3>
            <p>Lessons Completed</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Clock />
          </div>
          <div className="stat-content">
            <h3>{stats.timeSpent}m</h3>
            <p>Time Spent Learning</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <CheckCircle />
          </div>
          <div className="stat-content">
            <h3>{stats.queriesWritten}</h3>
            <p>Queries Written</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Trophy />
          </div>
          <div className="stat-content">
            <h3>{stats.badgesEarned}</h3>
            <p>Badges Earned</p>
          </div>
        </div>
      </div>

      <section className="badges-section">
        <h2>Achievements</h2>
        <div className="badges-grid">
          {badges.map(badge => (
            <div key={badge.id} className={`badge ${badge.earned ? 'earned' : 'locked'}`}>
              <div className="badge-icon">{badge.icon}</div>
              <h3>{badge.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="activity-section">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          {recentActivity.map((item, index) => (
            <div key={index} className="activity-item">
              <div className="activity-date">{item.date}</div>
              <div className="activity-description">{item.activity}</div>
              <div className={`activity-type ${item.type}`}></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};