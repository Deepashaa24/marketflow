import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import { useApp } from '../../context/AppContext';
import styles from './Vendors.module.css';

const Vendors = () => {
  const { 
    vendors, 
    events, 
    approveVendor, 
    rejectVendor, 
    updateVendor,
    addPayment 
  } = useApp();

  const [filterEvent, setFilterEvent] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredVendors = vendors.filter(vendor => {
    const eventMatch = filterEvent === 'all' || vendor.eventId === parseInt(filterEvent);
    const statusMatch = filterStatus === 'all' || vendor.status === filterStatus;
    return eventMatch && statusMatch;
  });

  const getEventName = (eventId) => {
    const event = events.find(e => e.id === eventId);
    return event ? event.eventName : 'Unknown Event';
  };

  const handleApprove = (vendorId) => {
    approveVendor(vendorId);
  };

  const handleReject = (vendorId) => {
    if (window.confirm('Are you sure you want to reject this vendor application?')) {
      rejectVendor(vendorId);
    }
  };

  const handleAssignBooth = (vendorId) => {
    const boothNumber = prompt('Enter booth number:');
    if (boothNumber) {
      updateVendor(vendorId, { boothNumber });
    }
  };

  const handleMarkPaid = (vendor) => {
    const amount = prompt('Enter payment amount ($):');
    if (amount && !isNaN(amount)) {
      addPayment({
        vendorId: vendor.id,
        eventId: vendor.eventId,
        amount: parseFloat(amount),
        paymentMethod: 'card',
        status: 'completed'
      });
    }
  };

  return (
    <div className={styles.vendorsPage}>
      <Sidebar activeView="vendors" />
      
      <main className={styles.mainContent}>
        <div className={styles.pageHeader}>
          <div className={styles.headerLeft}>
            <h1 className={styles.pageTitle}>🏪 Vendor Management</h1>
            <p className={styles.pageSubtitle}>Manage vendor applications and assignments</p>
          </div>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{vendors.length}</span>
              <span className={styles.statLabel}>Total Vendors</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{vendors.filter(v => v.status === 'pending').length}</span>
              <span className={styles.statLabel}>Pending</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{vendors.filter(v => v.status === 'approved').length}</span>
              <span className={styles.statLabel}>Approved</span>
            </div>
          </div>
        </div>

        <div className={styles.filterSection}>
          <div className={styles.filterGroup}>
            <label>Filter by Event:</label>
            <select 
              value={filterEvent} 
              onChange={(e) => setFilterEvent(e.target.value)}
              className={styles.select}
            >
              <option value="all">All Events</option>
              {events.map(event => (
                <option key={event.id} value={event.id}>{event.eventName}</option>
              ))}
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label>Filter by Status:</label>
            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
              className={styles.select}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className={styles.vendorsGrid}>
          {filteredVendors.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>📭</div>
              <h3>No Vendors Found</h3>
              <p>No vendors match the selected filters.</p>
            </div>
          ) : (
            filteredVendors.map(vendor => (
              <div key={vendor.id} className={styles.vendorCard}>
                <div className={styles.cardHeader}>
                  <div className={styles.vendorInfo}>
                    <h3 className={styles.vendorName}>{vendor.name}</h3>
                    <p className={styles.eventName}>📅 {getEventName(vendor.eventId)}</p>
                  </div>
                  <span className={`${styles.statusBadge} ${styles[vendor.status]}`}>
                    {vendor.status}
                  </span>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.infoRow}>
                    <span className={styles.icon}>📧</span>
                    <span className={styles.infoText}>{vendor.email}</span>
                  </div>
                  <div className={styles.infoRow}>
                    <span className={styles.icon}>📞</span>
                    <span className={styles.infoText}>{vendor.phone}</span>
                  </div>
                  <div className={styles.infoRow}>
                    <span className={styles.icon}>🏢</span>
                    <span className={styles.infoText}>{vendor.businessType}</span>
                  </div>
                  {vendor.boothNumber && (
                    <div className={styles.infoRow}>
                      <span className={styles.icon}>🎪</span>
                      <span className={styles.infoText}>Booth #{vendor.boothNumber}</span>
                    </div>
                  )}
                  <div className={styles.infoRow}>
                    <span className={styles.icon}>💳</span>
                    <span className={`${styles.paymentStatus} ${styles[vendor.paymentStatus]}`}>
                      {vendor.paymentStatus === 'paid' ? '✅ Paid' : '⏳ Pending Payment'}
                    </span>
                  </div>
                </div>

                <div className={styles.cardActions}>
                  {vendor.status === 'pending' && (
                    <>
                      <button 
                        className={`${styles.actionBtn} ${styles.approve}`}
                        onClick={() => handleApprove(vendor.id)}
                      >
                        ✅ Approve
                      </button>
                      <button 
                        className={`${styles.actionBtn} ${styles.reject}`}
                        onClick={() => handleReject(vendor.id)}
                      >
                        ❌ Reject
                      </button>
                    </>
                  )}
                  
                  {vendor.status === 'approved' && (
                    <>
                      <button 
                        className={`${styles.actionBtn} ${styles.secondary}`}
                        onClick={() => handleAssignBooth(vendor.id)}
                      >
                        🎪 Assign Booth
                      </button>
                      {vendor.paymentStatus !== 'paid' && (
                        <button 
                          className={`${styles.actionBtn} ${styles.primary}`}
                          onClick={() => handleMarkPaid(vendor)}
                        >
                          💰 Mark Paid
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default Vendors;
