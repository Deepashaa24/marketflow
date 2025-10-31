import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import CreateEventModal from '../../components/CreateEventModal/CreateEventModal';
import { useApp } from '../../context/AppContext';
import styles from './Events.module.css';

const Events = () => {
  const { events, addEvent, updateEvent, deleteEvent, getVendorsByEvent } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const handleCreateEvent = (newEvent) => {
    addEvent(newEvent);
    setIsModalOpen(false);
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setIsModalOpen(true);
  };

  const handleUpdateEvent = (updatedData) => {
    if (editingEvent) {
      updateEvent(editingEvent.id, updatedData);
      setEditingEvent(null);
      setIsModalOpen(false);
    }
  };

  const handleDeleteEvent = (eventId) => {
    if (window.confirm('Are you sure you want to delete this event? All associated vendors and payments will be removed.')) {
      deleteEvent(eventId);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const filteredEvents = filterStatus === 'all' 
    ? events 
    : events.filter(event => event.status === filterStatus);

  return (
    <div className={styles.eventsPage}>
      <Sidebar activeView="events" />
      
      <main className={styles.mainContent}>
        <div className={styles.pageHeader}>
          <div className={styles.headerLeft}>
            <h1 className={styles.pageTitle}>📅 Events Management</h1>
            <p className={styles.pageSubtitle}>Manage all your events and their details</p>
          </div>
          <button 
            className={styles.createBtn}
            onClick={() => {
              setEditingEvent(null);
              setIsModalOpen(true);
            }}
          >
            <span>➕</span> Create New Event
          </button>
        </div>

        <div className={styles.filterSection}>
          <div className={styles.filterButtons}>
            <button 
              className={`${styles.filterBtn} ${filterStatus === 'all' ? styles.active : ''}`}
              onClick={() => setFilterStatus('all')}
            >
              All Events ({events.length})
            </button>
            <button 
              className={`${styles.filterBtn} ${filterStatus === 'upcoming' ? styles.active : ''}`}
              onClick={() => setFilterStatus('upcoming')}
            >
              Upcoming ({events.filter(e => e.status === 'upcoming').length})
            </button>
            <button 
              className={`${styles.filterBtn} ${filterStatus === 'active' ? styles.active : ''}`}
              onClick={() => setFilterStatus('active')}
            >
              Active ({events.filter(e => e.status === 'active').length})
            </button>
            <button 
              className={`${styles.filterBtn} ${filterStatus === 'completed' ? styles.active : ''}`}
              onClick={() => setFilterStatus('completed')}
            >
              Completed ({events.filter(e => e.status === 'completed').length})
            </button>
          </div>
        </div>

        <div className={styles.eventsTable}>
          <div className={styles.tableHeader}>
            <div className={styles.th} style={{width: '25%'}}>Event Name</div>
            <div className={styles.th} style={{width: '15%'}}>Date</div>
            <div className={styles.th} style={{width: '20%'}}>Location</div>
            <div className={styles.th} style={{width: '12%'}}>Vendors</div>
            <div className={styles.th} style={{width: '10%'}}>Status</div>
            <div className={styles.th} style={{width: '18%'}}>Actions</div>
          </div>

          <div className={styles.tableBody}>
            {filteredEvents.length === 0 ? (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>📭</div>
                <h3>No Events Found</h3>
                <p>Create your first event to get started!</p>
              </div>
            ) : (
              filteredEvents.map(event => {
                const vendors = getVendorsByEvent(event.id);
                return (
                  <div key={event.id} className={styles.tableRow}>
                    <div className={styles.td} style={{width: '25%'}}>
                      <div className={styles.eventName}>
                        <span className={styles.eventIcon}>🎪</span>
                        <div>
                          <div className={styles.name}>{event.eventName}</div>
                          {event.description && (
                            <div className={styles.description}>{event.description}</div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className={styles.td} style={{width: '15%'}}>
                      {formatDate(event.eventDate)}
                    </div>
                    <div className={styles.td} style={{width: '20%'}}>
                      <span className={styles.location}>📍 {event.location}</span>
                    </div>
                    <div className={styles.td} style={{width: '12%'}}>
                      <div className={styles.vendorCount}>
                        <span className={styles.count}>{event.vendorCount}</span>
                        <span className={styles.max}>/ {event.maxVendors || 50}</span>
                      </div>
                    </div>
                    <div className={styles.td} style={{width: '10%'}}>
                      <span className={`${styles.statusBadge} ${styles[event.status]}`}>
                        {event.status}
                      </span>
                    </div>
                    <div className={styles.td} style={{width: '18%'}}>
                      <div className={styles.actions}>
                        <button 
                          className={styles.actionBtn}
                          onClick={() => handleEditEvent(event)}
                          title="Edit Event"
                        >
                          ✏️
                        </button>
                        <button 
                          className={styles.actionBtn}
                          onClick={() => handleDeleteEvent(event.id)}
                          title="Delete Event"
                        >
                          🗑️
                        </button>
                        <button 
                          className={`${styles.actionBtn} ${styles.primary}`}
                          onClick={() => window.location.href = `/vendors?event=${event.id}`}
                          title="View Vendors"
                        >
                          👥 ({vendors.length})
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {isModalOpen && (
          <CreateEventModal
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false);
              setEditingEvent(null);
            }}
            onCreateEvent={editingEvent ? handleUpdateEvent : handleCreateEvent}
            existingEvent={editingEvent}
          />
        )}
      </main>
    </div>
  );
};

export default Events;
