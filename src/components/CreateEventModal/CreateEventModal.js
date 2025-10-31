import React, { useState, useEffect } from 'react';
import styles from './CreateEventModal.module.css';

const CreateEventModal = ({ isOpen, onClose, onCreateEvent, existingEvent }) => {
  const [formData, setFormData] = useState({
    eventName: '',
    eventDate: '',
    location: '',
    description: '',
    maxVendors: 30,
    vendorCount: 0,
  });

  useEffect(() => {
    if (existingEvent) {
      setFormData({
        eventName: existingEvent.eventName || '',
        eventDate: existingEvent.eventDate || '',
        location: existingEvent.location || '',
        description: existingEvent.description || '',
        maxVendors: existingEvent.maxVendors || 30,
        vendorCount: existingEvent.vendorCount || 0,
      });
    } else {
      setFormData({
        eventName: '',
        eventDate: '',
        location: '',
        description: '',
        maxVendors: 30,
        vendorCount: 0,
      });
    }
  }, [existingEvent, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.eventName && formData.eventDate) {
      onCreateEvent(formData);
      setFormData({ 
        eventName: '', 
        eventDate: '', 
        location: '', 
        description: '',
        maxVendors: 30,
        vendorCount: 0
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>Create New Event</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ✕
          </button>
        </div>

        <form className={styles.modalForm} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.formLabel} htmlFor="eventName">
              Event Name *
            </label>
            <input
              type="text"
              id="eventName"
              name="eventName"
              className={styles.formInput}
              value={formData.eventName}
              onChange={handleChange}
              placeholder="e.g., Downtown Farmer's Market"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel} htmlFor="eventDate">
              Event Date *
            </label>
            <input
              type="date"
              id="eventDate"
              name="eventDate"
              className={styles.formInput}
              value={formData.eventDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel} htmlFor="location">
              Location *
            </label>
            <input
              type="text"
              id="location"
              name="location"
              className={styles.formInput}
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Main Street Plaza"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel} htmlFor="description">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              className={styles.formTextarea}
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description of your event"
              rows="3"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel} htmlFor="maxVendors">
              Maximum Vendor Capacity
            </label>
            <input
              type="number"
              id="maxVendors"
              name="maxVendors"
              className={styles.formInput}
              value={formData.maxVendors}
              onChange={handleChange}
              placeholder="30"
              min="1"
            />
          </div>

          <div className={styles.modalFooter}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className={styles.submitButton}>
              <span>✨</span> Create Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEventModal;
