import React from 'react';
import { Link } from 'react-router-dom';
import { Database, Eye, Zap, Target } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Learn SQL Through Visual Exploration</h1>
          <p>
            Master SQL concepts with interactive colored sets, diagrams, and 
            hands-on exercises designed for visual learners.
          </p>
          <div className="cta-buttons">
            <Link to="/lessons" className="btn btn-primary">
              Start Learning
            </Link>
            <Link to="/playground" className="btn btn-secondary">
              Try Playground
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-demo">
            <div className="table-representation">
              <div className="shape-container">
                <div className="shape circle blue"></div>
                <div className="shape circle orange"></div>
                <div className="shape circle green"></div>
              </div>
              <div className="arrow">→</div>
              <div className="query-result">
                <div className="shape circle blue"></div>
                <div className="shape circle green"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why Visual SQL Learning?</h2>
        <div className="features-grid">
          <div className="feature">
            <Eye className="feature-icon" />
            <h3>Visual Understanding</h3>
            <p>See SQL operations as colored shapes and interactive diagrams</p>
          </div>
          <div className="feature">
            <Zap className="feature-icon" />
            <h3>Interactive Learning</h3>
            <p>Drag, drop, and manipulate data to understand concepts hands-on</p>
          </div>
          <div className="feature">
            <Target className="feature-icon" />
            <h3>Progressive Lessons</h3>
            <p>Build skills step-by-step from basic concepts to advanced queries</p>
          </div>
          <div className="feature">
            <Database className="feature-icon" />
            <h3>Real SQL Practice</h3>
            <p>Write actual SQL queries with instant visual feedback</p>
          </div>
        </div>
      </section>
    </div>
  );
};