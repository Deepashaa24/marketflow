import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import { useApp } from '../../context/AppContext';
import styles from './Settings.module.css';

const Settings = () => {
  const { 
    profile: contextProfile, 
    updateProfile, 
    notifications: contextNotifications,
    updateNotifications,
    paymentSettings: contextPaymentSettings,
    updatePaymentSettings
  } = useApp();

  const [profile, setProfile] = useState(contextProfile);
  const [notifications, setNotifications] = useState(contextNotifications);
  const [paymentSettings, setPaymentSettings] = useState(contextPaymentSettings);
  const [saveMessage, setSaveMessage] = useState('');

  // Update local state when context changes
  useEffect(() => {
    setProfile(contextProfile);
  }, [contextProfile]);

  useEffect(() => {
    setNotifications(contextNotifications);
  }, [contextNotifications]);

  useEffect(() => {
    setPaymentSettings(contextPaymentSettings);
  }, [contextPaymentSettings]);

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleNotificationChange = (e) => {
    setNotifications({
      ...notifications,
      [e.target.name]: e.target.checked
    });
  };

  const handlePaymentSettingChange = (e) => {
    setPaymentSettings({
      ...paymentSettings,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveProfile = () => {
    updateProfile(profile);
    setSaveMessage('Profile settings saved successfully! ✅');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleSaveNotifications = () => {
    updateNotifications(notifications);
    setSaveMessage('Notification preferences saved successfully! ✅');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleSavePayment = () => {
    updatePaymentSettings(paymentSettings);
    setSaveMessage('Payment settings saved successfully! ✅');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  return (
    <div className={styles.settingsPage}>
      <Sidebar activeView="settings" />
      
      <main className={styles.mainContent}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>⚙️ Settings</h1>
          <p className={styles.pageSubtitle}>Manage your account and preferences</p>
        </div>

        {saveMessage && (
          <div className={styles.successMessage}>
            {saveMessage}
          </div>
        )}

        <div className={styles.settingsSections}>
          {/* Profile Settings */}
          <div className={styles.settingCard}>
            <div className={styles.cardHeader}>
              <div className={styles.headerIcon}>👤</div>
              <div>
                <h2 className={styles.cardTitle}>Profile Information</h2>
                <p className={styles.cardSubtitle}>Update your personal details</p>
              </div>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Full Name</label>
                  <input 
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Email Address</label>
                  <input 
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Phone Number</label>
                  <input 
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleProfileChange}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Organization</label>
                  <input 
                    type="text"
                    name="organization"
                    value={profile.organization}
                    onChange={handleProfileChange}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>Role</label>
                <input 
                  type="text"
                  name="role"
                  value={profile.role}
                  onChange={handleProfileChange}
                  className={styles.input}
                />
              </div>

              <button 
                className={styles.saveBtn}
                onClick={handleSaveProfile}
              >
                💾 Save Profile Changes
              </button>
            </div>
          </div>

          {/* Notification Settings */}
          <div className={styles.settingCard}>
            <div className={styles.cardHeader}>
              <div className={styles.headerIcon}>🔔</div>
              <div>
                <h2 className={styles.cardTitle}>Notification Preferences</h2>
                <p className={styles.cardSubtitle}>Choose how you want to be notified</p>
              </div>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                  <input 
                    type="checkbox"
                    name="emailNewVendor"
                    checked={notifications.emailNewVendor}
                    onChange={handleNotificationChange}
                    className={styles.checkbox}
                  />
                  <div className={styles.checkboxContent}>
                    <span className={styles.checkboxTitle}>New Vendor Applications</span>
                    <span className={styles.checkboxDesc}>Receive email when a vendor applies to your event</span>
                  </div>
                </label>
              </div>

              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                  <input 
                    type="checkbox"
                    name="emailPayment"
                    checked={notifications.emailPayment}
                    onChange={handleNotificationChange}
                    className={styles.checkbox}
                  />
                  <div className={styles.checkboxContent}>
                    <span className={styles.checkboxTitle}>Payment Confirmations</span>
                    <span className={styles.checkboxDesc}>Get notified when payments are completed</span>
                  </div>
                </label>
              </div>

              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                  <input 
                    type="checkbox"
                    name="emailEventReminder"
                    checked={notifications.emailEventReminder}
                    onChange={handleNotificationChange}
                    className={styles.checkbox}
                  />
                  <div className={styles.checkboxContent}>
                    <span className={styles.checkboxTitle}>Event Reminders</span>
                    <span className={styles.checkboxDesc}>Receive reminders before your events start</span>
                  </div>
                </label>
              </div>

              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                  <input 
                    type="checkbox"
                    name="smsNotifications"
                    checked={notifications.smsNotifications}
                    onChange={handleNotificationChange}
                    className={styles.checkbox}
                  />
                  <div className={styles.checkboxContent}>
                    <span className={styles.checkboxTitle}>SMS Notifications</span>
                    <span className={styles.checkboxDesc}>Receive important updates via text message</span>
                  </div>
                </label>
              </div>

              <button 
                className={styles.saveBtn}
                onClick={handleSaveNotifications}
              >
                💾 Save Notification Preferences
              </button>
            </div>
          </div>

          {/* Payment Settings */}
          <div className={styles.settingCard}>
            <div className={styles.cardHeader}>
              <div className={styles.headerIcon}>💳</div>
              <div>
                <h2 className={styles.cardTitle}>Payment Configuration</h2>
                <p className={styles.cardSubtitle}>Configure default payment settings</p>
              </div>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Default Vendor Fee ($)</label>
                  <input 
                    type="number"
                    name="defaultFee"
                    value={paymentSettings.defaultFee}
                    onChange={handlePaymentSettingChange}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Currency</label>
                  <select 
                    name="currency"
                    value={paymentSettings.currency}
                    onChange={handlePaymentSettingChange}
                    className={styles.select}
                  >
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                    <option value="INR">INR - Indian Rupee</option>
                  </select>
                </div>
              </div>

              <button 
                className={styles.saveBtn}
                onClick={handleSavePayment}
              >
                💾 Save Payment Settings
              </button>
            </div>
          </div>

          {/* Security Settings */}
          <div className={styles.settingCard}>
            <div className={styles.cardHeader}>
              <div className={styles.headerIcon}>🔒</div>
              <div>
                <h2 className={styles.cardTitle}>Security</h2>
                <p className={styles.cardSubtitle}>Manage your account security</p>
              </div>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.securityActions}>
                <button className={styles.secondaryBtn}>
                  🔑 Change Password
                </button>
                <button className={styles.secondaryBtn}>
                  📱 Enable Two-Factor Authentication
                </button>
                <button className={styles.secondaryBtn}>
                  📋 View Login History
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;
