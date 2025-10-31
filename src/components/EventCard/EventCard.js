import React from 'react';
import styles from './EventCard.module.css';

const EventCard = ({ eventId, eventName, eventDate, vendorCount, location, onViewVendors }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const handleViewVendorsClick = () => {
    if (onViewVendors) {
      onViewVendors(eventId, eventName);
    }
  };

  return (
    <div className={styles.eventCard}>
      <div className={styles.cardHeader}>
        <div className={styles.eventIcon}>📅</div>
        <div className={styles.eventStatus}>
          <span className={styles.statusBadge}>Upcoming</span>
        </div>
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.eventName}>{eventName}</h3>
        <p className={styles.eventDate}>
          <span className={styles.dateIcon}>🗓️</span>
          {formatDate(eventDate)}
        </p>
        {location && (
          <p className={styles.eventLocation}>
            <span className={styles.locationIcon}>📍</span>
            {location}
          </p>
        )}
      </div>

      <div className={styles.cardFooter}>
        <div className={styles.vendorInfo}>
          <span className={styles.vendorCount}>{vendorCount || 0}</span>
          <span className={styles.vendorLabel}>Vendors</span>
        </div>
        <button 
          className={styles.viewButton}
          onClick={handleViewVendorsClick}
        >
          View Vendors
          <span className={styles.arrowIcon}>→</span>
        </button>
      </div>
    </div>
  );
};

export default EventCard;
