import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import EventCard from '../../components/EventCard/EventCard';
import CreateEventModal from '../../components/CreateEventModal/CreateEventModal';
import { useApp } from '../../context/AppContext';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const { events, addEvent, getStats } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = getStats();

  const handleCreateEvent = (newEvent) => {
    addEvent(newEvent);
    setIsModalOpen(false);
  };

  const handleViewVendors = (eventId, eventName) => {
    window.location.href = `/vendors?event=${eventId}`;
  };

  return (
    <div className={styles.dashboardContainer}>
      <Sidebar activeView="dashboard" />
      
      <main className={styles.mainContent}>
        <div className={styles.contentWrapper}>
          {/* Header Section */}
          <header className={styles.dashboardHeader}>
            <div className={styles.headerLeft}>
              <h1 className={styles.welcomeTitle}>Welcome, Organizer!</h1>
              <p className={styles.welcomeSubtitle}>
                Manage your events, vendors, and payments all in one place.
              </p>
            </div>
            <div className={styles.headerRight}>
              <button 
                className={styles.createEventBtn}
                onClick={() => setIsModalOpen(true)}
              >
                <span className={styles.btnIcon}>➕</span>
                Create New Event
              </button>
            </div>
          </header>

          {/* Statistics Cards */}
          <section className={styles.statsSection}>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>📅</div>
              <div className={styles.statContent}>
                <h3 className={styles.statValue}>{stats.totalEvents}</h3>
                <p className={styles.statLabel}>Total Events</p>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>👥</div>
              <div className={styles.statContent}>
                <h3 className={styles.statValue}>{stats.totalVendors}</h3>
                <p className={styles.statLabel}>Total Vendors</p>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>⏳</div>
              <div className={styles.statContent}>
                <h3 className={styles.statValue}>{stats.pendingVendors}</h3>
                <p className={styles.statLabel}>Pending Applications</p>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>💰</div>
              <div className={styles.statContent}>
                <h3 className={styles.statValue}>${stats.totalRevenue}</h3>
                <p className={styles.statLabel}>Total Revenue</p>
              </div>
            </div>
          </section>

          {/* Events Grid Section */}
          <section className={styles.eventsSection}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Your Upcoming Events</h2>
              <p className={styles.sectionSubtitle}>
                {events.length} events scheduled
              </p>
            </div>

            <div className={styles.eventsGrid}>
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  eventId={event.id}
                  eventName={event.eventName}
                  eventDate={event.eventDate}
                  vendorCount={event.vendorCount}
                  location={event.location}
                  onViewVendors={handleViewVendors}
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Create Event Modal */}
      <CreateEventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreateEvent={handleCreateEvent}
      />
    </div>
  );
};

export default Dashboard;
