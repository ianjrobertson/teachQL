import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Database, Home, BookOpen, Code, BarChart3 } from 'lucide-react';

export const Header: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/lessons', label: 'Lessons', icon: BookOpen },
    { path: '/playground', label: 'Playground', icon: Code },
    { path: '/progress', label: 'Progress', icon: BarChart3 },
  ];

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <Database size={24} />
          <span>TeachSQL</span>
        </div>
        <nav>
          <ul className="nav-list">
            {navItems.map(({ path, label, icon: Icon }) => (
              <li key={path}>
                <Link 
                  to={path} 
                  className={`nav-link ${location.pathname === path ? 'active' : ''}`}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};