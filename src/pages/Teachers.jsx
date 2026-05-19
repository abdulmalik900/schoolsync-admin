import React, { useState, useEffect } from 'react';
import { fetchTeachers } from '../services/api';
import { Search, Plus, Filter, RefreshCw, MoreVertical } from 'lucide-react';
import './TableLayout.css';

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchTeachers();
      setTeachers(data);
    } catch (error) {
      console.error("Failed to load teachers", error);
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
          <h1 className="page-title">Teachers Staff</h1>
          <p className="page-subtitle">Manage school faculty and staff members.</p>
        </div>
        <div className="header-actions">
          <button className="btn-icon" onClick={loadData} disabled={loading} title="Refresh">
            <RefreshCw size={18} className={loading ? 'spin' : ''} />
          </button>
          <button className="btn-primary">
            <Plus size={18} />
            Add Teacher
          </button>
        </div>
      </div>

      <div className="card table-wrapper">
        <div className="table-toolbar">
          <div className="search-bar" style={{ width: '300px' }}>
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search by name or subject..." />
          </div>
          <button className="btn-icon" title="Filter">
            <Filter size={18} />
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Subject</th>
                <th>Experience</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-8">
                    <div className="flex justify-center items-center gap-2">
                      <RefreshCw size={20} className="spin text-accent" />
                      <span className="text-muted">Fetching teachers data...</span>
                    </div>
                  </td>
                </tr>
              ) : teachers.length > 0 ? (
                teachers.map((teacher) => (
                  <tr key={teacher.id}>
                    <td className="font-medium text-primary-dark">{teacher.id}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar-small">
                          {teacher.name.charAt(0)}
                        </div>
                        <span className="font-medium">{teacher.name}</span>
                      </div>
                    </td>
                    <td>{teacher.subject}</td>
                    <td>{teacher.experience}</td>
                    <td>
                      <span className={`badge ${teacher.status.toLowerCase().replace(' ', '-')}`}>
                        {teacher.status}
                      </span>
                    </td>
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
                    No teachers found.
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

export default Teachers;
