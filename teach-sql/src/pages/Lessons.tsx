import React from 'react';
import { CheckCircle, Circle, Lock } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  locked: boolean;
  category: string;
}

export const Lessons: React.FC = () => {
  const lessons: Lesson[] = [
    {
      id: 'basic-1',
      title: 'Tables and Data',
      description: 'Understanding tables as containers of colored shapes',
      completed: false,
      locked: false,
      category: 'Basic Concepts'
    },
    {
      id: 'basic-2',
      title: 'Rows and Columns',
      description: 'Individual items and their properties',
      completed: false,
      locked: false,
      category: 'Basic Concepts'
    },
    {
      id: 'select-1',
      title: 'SELECT Basics',
      description: 'Choosing which data to display',
      completed: false,
      locked: true,
      category: 'SELECT Operations'
    },
    {
      id: 'select-2',
      title: 'WHERE Filtering',
      description: 'Visual filtering with conditions',
      completed: false,
      locked: true,
      category: 'SELECT Operations'
    },
    {
      id: 'joins-1',
      title: 'INNER JOIN',
      description: 'Intersection of two data sets',
      completed: false,
      locked: true,
      category: 'JOINs with Visual Sets'
    },
    {
      id: 'joins-2',
      title: 'LEFT/RIGHT JOIN',
      description: 'One set with additions from another',
      completed: false,
      locked: true,
      category: 'JOINs with Visual Sets'
    }
  ];

  const categories = [...new Set(lessons.map(lesson => lesson.category))];

  return (
    <div className="lessons">
      <div className="lessons-header">
        <h1>SQL Learning Path</h1>
        <p>Master SQL through interactive visual lessons</p>
      </div>

      <div className="lessons-content">
        {categories.map(category => (
          <section key={category} className="lesson-category">
            <h2>{category}</h2>
            <div className="lessons-grid">
              {lessons
                .filter(lesson => lesson.category === category)
                .map(lesson => (
                  <div 
                    key={lesson.id} 
                    className={`lesson-card ${lesson.locked ? 'locked' : ''} ${lesson.completed ? 'completed' : ''}`}
                  >
                    <div className="lesson-status">
                      {lesson.completed ? (
                        <CheckCircle className="status-icon completed" />
                      ) : lesson.locked ? (
                        <Lock className="status-icon locked" />
                      ) : (
                        <Circle className="status-icon available" />
                      )}
                    </div>
                    <div className="lesson-content">
                      <h3>{lesson.title}</h3>
                      <p>{lesson.description}</p>
                      <button 
                        className="btn btn-primary lesson-btn"
                        disabled={lesson.locked}
                      >
                        {lesson.completed ? 'Review' : 'Start Lesson'}
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};