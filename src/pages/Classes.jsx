import React, { useState, useEffect } from 'react';
import { fetchClasses } from '../services/api';
import { Search, Plus, RefreshCw, MoreVertical } from 'lucide-react';
import './TableLayout.css';

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchClasses();
      setClasses(data);
    } catch (error) {
      console.error("Failed to load classes", error);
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
          <h1 className="page-title">Classes & Subjects</h1>
          <p className="page-subtitle">Manage class sections and assigned teachers.</p>
        </div>
        <div className="header-actions">
          <button className="btn-icon" onClick={loadData} disabled={loading} title="Refresh">
            <RefreshCw size={18} className={loading ? 'spin' : ''} />
          </button>
          <button className="btn-primary">
            <Plus size={18} />
            Create Class
          </button>
        </div>
      </div>

      <div className="card table-wrapper">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Class ID</th>
                <th>Name</th>
                <th>Class Teacher</th>
                <th>Capacity</th>
                <th>Current Strength</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-8">
                    <div className="flex justify-center items-center gap-2">
                      <RefreshCw size={20} className="spin text-accent" />
                      <span className="text-muted">Fetching classes...</span>
                    </div>
                  </td>
                </tr>
              ) : classes.length > 0 ? (
                classes.map((cls) => (
                  <tr key={cls.id}>
                    <td className="font-medium text-primary-dark">{cls.id}</td>
                    <td className="font-medium">{cls.name}</td>
                    <td>{cls.classTeacher}</td>
                    <td>{cls.capacity}</td>
                    <td>{cls.strength}</td>
                    <td>
                      <button className="btn-icon-small">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-muted">
                    No classes found.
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

export default Classes;
