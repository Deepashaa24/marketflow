import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import styles from './Sidebar.module.css';

const Sidebar = ({ activeView }) => {
  const location = useLocation();
  const { profile } = useApp();
  
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', path: '/dashboard' },
    { id: 'events', label: 'Events', icon: '📅', path: '/events' },
    { id: 'vendors', label: 'Vendors', icon: '��', path: '/vendors' },
    { id: 'payments', label: 'Payments', icon: '💳', path: '/payments' },
    { id: 'settings', label: 'Settings', icon: '⚙️', path: '/settings' },
  ];

  const isActive = (item) => {
    return location.pathname === item.path || activeView === item.id;
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <h2 className={styles.logo}>EventGrid</h2>
        <p className={styles.tagline}>Organizer Portal</p>
      </div>

      <nav className={styles.navigation}>
        <ul className={styles.navList}>
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.path}
                className={`${styles.navLink} ${
                  isActive(item) ? styles.active : ''
                }`}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span className={styles.navLabel}>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.sidebarFooter}>
        <div className={styles.userProfile}>
          <div className={styles.userAvatar}>{profile.avatar}</div>
          <div className={styles.userInfo}>
            <p className={styles.userName}>{profile.name}</p>
            <p className={styles.userRole}>{profile.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
