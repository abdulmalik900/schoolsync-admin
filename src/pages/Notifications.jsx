import React, { useState, useEffect } from 'react';
import { fetchNotifications } from '../services/api';
import { RefreshCw, Bell } from 'lucide-react';
import './TableLayout.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchNotifications();
      setNotifications(data);
    } catch (error) {
      console.error("Failed to load notifications", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="page-container students-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Notifications</h1>
          <p className="page-subtitle">Recent alerts and system messages.</p>
        </div>
        <div className="header-actions">
          <button className="btn-icon" onClick={loadData} disabled={loading} title="Refresh">
            <RefreshCw size={18} className={loading ? 'spin' : ''} />
          </button>
        </div>
      </div>

      <div className="card table-wrapper">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Title</th>
                <th>Message</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="text-center py-8">
                    <div className="flex justify-center items-center gap-2">
                      <RefreshCw size={20} className="spin text-accent" />
                      <span className="text-muted">Fetching notifications...</span>
                    </div>
                  </td>
                </tr>
              ) : notifications.length > 0 ? (
                notifications.map((notif) => (
                  <tr key={notif.id}>
                    <td>
                      <span className={`badge ${notif.type.toLowerCase()}`}>
                        {notif.type}
                      </span>
                    </td>
                    <td className="font-medium text-primary-dark">{notif.title}</td>
                    <td className="text-muted">{notif.message}</td>
                    <td className="text-sm">{notif.date}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-8 text-muted">
                    No new notifications.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
