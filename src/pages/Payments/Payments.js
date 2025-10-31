import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import { useApp } from '../../context/AppContext';
import styles from './Payments.module.css';

const Payments = () => {
  const { payments, vendors, events, getTotalRevenue, getPendingPayments } = useApp();
  const [filterStatus, setFilterStatus] = useState('all');

  const totalRevenue = getTotalRevenue();
  const pendingPayments = getPendingPayments();
  const completedPayments = payments.filter(p => p.status === 'completed');

  const filteredPayments = filterStatus === 'all' 
    ? payments 
    : payments.filter(p => p.status === filterStatus);

  const getVendorName = (vendorId) => {
    const vendor = vendors.find(v => v.id === vendorId);
    return vendor ? vendor.name : 'Unknown Vendor';
  };

  const getEventName = (eventId) => {
    const event = events.find(e => e.id === eventId);
    return event ? event.eventName : 'Unknown Event';
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatCurrency = (amount) => {
    return `$${amount.toFixed(2)}`;
  };

  return (
    <div className={styles.paymentsPage}>
      <Sidebar activeView="payments" />
      
      <main className={styles.mainContent}>
        <div className={styles.pageHeader}>
          <div className={styles.headerLeft}>
            <h1 className={styles.pageTitle}>💳 Payments Dashboard</h1>
            <p className={styles.pageSubtitle}>Track and manage all payment transactions</p>
          </div>
        </div>

        <div className={styles.statsCards}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{background: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)'}}>
              💰
            </div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{formatCurrency(totalRevenue)}</div>
              <div className={styles.statLabel}>Total Revenue</div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)'}}>
              ✅
            </div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{completedPayments.length}</div>
              <div className={styles.statLabel}>Completed Payments</div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{background: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)'}}>
              ⏳
            </div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{pendingPayments.length}</div>
              <div className={styles.statLabel}>Pending Payments</div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{background: 'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)'}}>
              📊
            </div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{payments.length}</div>
              <div className={styles.statLabel}>Total Transactions</div>
            </div>
          </div>
        </div>

        <div className={styles.filterSection}>
          <div className={styles.filterButtons}>
            <button 
              className={`${styles.filterBtn} ${filterStatus === 'all' ? styles.active : ''}`}
              onClick={() => setFilterStatus('all')}
            >
              All Payments ({payments.length})
            </button>
            <button 
              className={`${styles.filterBtn} ${filterStatus === 'completed' ? styles.active : ''}`}
              onClick={() => setFilterStatus('completed')}
            >
              Completed ({completedPayments.length})
            </button>
            <button 
              className={`${styles.filterBtn} ${filterStatus === 'pending' ? styles.active : ''}`}
              onClick={() => setFilterStatus('pending')}
            >
              Pending ({pendingPayments.length})
            </button>
          </div>
        </div>

        <div className={styles.paymentsTable}>
          <div className={styles.tableHeader}>
            <div className={styles.th} style={{width: '15%'}}>Transaction ID</div>
            <div className={styles.th} style={{width: '20%'}}>Vendor</div>
            <div className={styles.th} style={{width: '20%'}}>Event</div>
            <div className={styles.th} style={{width: '12%'}}>Amount</div>
            <div className={styles.th} style={{width: '13%'}}>Date</div>
            <div className={styles.th} style={{width: '10%'}}>Method</div>
            <div className={styles.th} style={{width: '10%'}}>Status</div>
          </div>

          <div className={styles.tableBody}>
            {filteredPayments.length === 0 ? (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>💳</div>
                <h3>No Payments Found</h3>
                <p>No payment transactions match the selected filter.</p>
              </div>
            ) : (
              filteredPayments.map(payment => (
                <div key={payment.id} className={styles.tableRow}>
                  <div className={styles.td} style={{width: '15%'}}>
                    <span className={styles.transactionId}>#{payment.transactionId}</span>
                  </div>
                  <div className={styles.td} style={{width: '20%'}}>
                    <div className={styles.vendorCell}>
                      <span className={styles.vendorIcon}>🏪</span>
                      <span>{getVendorName(payment.vendorId)}</span>
                    </div>
                  </div>
                  <div className={styles.td} style={{width: '20%'}}>
                    <span className={styles.eventName}>📅 {getEventName(payment.eventId)}</span>
                  </div>
                  <div className={styles.td} style={{width: '12%'}}>
                    <span className={styles.amount}>{formatCurrency(payment.amount)}</span>
                  </div>
                  <div className={styles.td} style={{width: '13%'}}>
                    {formatDate(payment.paymentDate)}
                  </div>
                  <div className={styles.td} style={{width: '10%'}}>
                    <span className={styles.method}>
                      {payment.paymentMethod === 'card' && '💳'}
                      {payment.paymentMethod === 'bank' && '🏦'}
                      {payment.paymentMethod === 'cash' && '💵'}
                      {payment.paymentMethod}
                    </span>
                  </div>
                  <div className={styles.td} style={{width: '10%'}}>
                    <span className={`${styles.statusBadge} ${styles[payment.status]}`}>
                      {payment.status === 'completed' && '✅'}
                      {payment.status === 'pending' && '⏳'}
                      {payment.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Payments;
