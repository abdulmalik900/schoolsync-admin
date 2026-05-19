import React, { useState } from 'react';
import { Save, User, Shield, Bell, Palette, Globe, Key, Moon, Monitor } from 'lucide-react';
import './Settings.css';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="page-container settings-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">System Settings</h1>
          <p className="page-subtitle">Manage your account preferences and system configurations.</p>
        </div>
        <button className="btn-primary">
          <Save size={18} />
          Save Changes
        </button>
      </div>

      <div className="settings-layout">
        <aside className="settings-sidebar card">
          <nav className="settings-nav">
            <button 
              className={`settings-tab ${activeTab === 'general' ? 'active' : ''}`}
              onClick={() => setActiveTab('general')}
            >
              <User size={18} />
              General Profile
            </button>
            <button 
              className={`settings-tab ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <Shield size={18} />
              Security & Access
            </button>
            <button 
              className={`settings-tab ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              <Bell size={18} />
              Notifications
            </button>
            <button 
              className={`settings-tab ${activeTab === 'appearance' ? 'active' : ''}`}
              onClick={() => setActiveTab('appearance')}
            >
              <Palette size={18} />
              Appearance
            </button>
          </nav>
        </aside>

        <main className="settings-content card">
          {activeTab === 'general' && (
            <div className="settings-section-animate">
              <h2 className="section-title">General Information</h2>
              <p className="section-desc">Update the basic information about the institution.</p>
              
              <div className="profile-upload-section">
                <div className="school-logo-placeholder">SS</div>
                <div className="upload-actions">
                  <button className="btn-secondary">Upload New Logo</button>
                  <button className="btn-text">Remove</button>
                </div>
              </div>

              <div className="form-grid">
                <div className="input-group">
                  <label>School Name</label>
                  <input type="text" defaultValue="SchoolSync Academy" />
                </div>
                <div className="input-group">
                  <label>Registration Number</label>
                  <input type="text" defaultValue="REG-2026-9874" />
                </div>
                <div className="input-group">
                  <label>Email Address</label>
                  <input type="email" defaultValue="admin@schoolsync.com" />
                </div>
                <div className="input-group">
                  <label>Phone Number</label>
                  <input type="tel" defaultValue="+1 (555) 123-4567" />
                </div>
                <div className="input-group full-width">
                  <label>Address</label>
                  <textarea defaultValue="123 Education Lane, Learning City, 90210" rows="3"></textarea>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="settings-section-animate">
              <h2 className="section-title">Security & Access</h2>
              <p className="section-desc">Manage passwords and authentication settings.</p>
              
              <div className="security-cards">
                <div className="security-card border-bottom">
                  <div className="security-info">
                    <Key size={24} className="text-primary-dark" />
                    <div>
                      <h4>Password</h4>
                      <p>Last changed 3 months ago</p>
                    </div>
                  </div>
                  <button className="btn-secondary">Change Password</button>
                </div>
                
                <div className="security-card">
                  <div className="security-info">
                    <Shield size={24} className="text-primary-dark" />
                    <div>
                      <h4>Two-Factor Authentication</h4>
                      <p>Add an extra layer of security to your account.</p>
                    </div>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" defaultChecked />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="settings-section-animate">
              <h2 className="section-title">Notification Preferences</h2>
              <p className="section-desc">Choose what alerts you want to receive.</p>
              
              <div className="notification-toggles">
                <div className="toggle-row">
                  <div>
                    <h4>Email Notifications</h4>
                    <p>Receive daily summaries and critical alerts via email.</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" defaultChecked />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="toggle-row">
                  <div>
                    <h4>Fee Payment Alerts</h4>
                    <p>Get notified when a large fee payment is collected.</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" defaultChecked />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="toggle-row">
                  <div>
                    <h4>Teacher Absences</h4>
                    <p>Alerts when a teacher marks themselves on leave.</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="settings-section-animate">
              <h2 className="section-title">Appearance</h2>
              <p className="section-desc">Customize how SchoolSync looks on your device.</p>
              
              <div className="theme-options">
                <label className="theme-card active">
                  <Monitor size={32} />
                  <span>Light Theme</span>
                  <input type="radio" name="theme" defaultChecked className="hidden-radio" />
                </label>
                <label className="theme-card disabled" title="Coming soon">
                  <Moon size={32} />
                  <span>Dark Theme</span>
                  <div className="coming-soon-badge">Soon</div>
                </label>
              </div>

              <div className="mt-8">
                <h3 className="sub-title">Primary Color</h3>
                <div className="color-swatches">
                  <div className="swatch active" style={{ backgroundColor: 'var(--primary-dark)' }}></div>
                  <div className="swatch" style={{ backgroundColor: '#4338ca' }}></div>
                  <div className="swatch" style={{ backgroundColor: '#0f766e' }}></div>
                  <div className="swatch" style={{ backgroundColor: '#be123c' }}></div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Settings;
