import React, { useState, useEffect } from 'react';
import { fetchStudents } from '../services/api';
import { Search, Filter, RefreshCw, Calendar as CalendarIcon } from 'lucide-react';
import './TableLayout.css';

const Attendance = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchStudents();
      setStudents(data);
    } catch (error) {
      console.error("Failed to load attendance", error);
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
          <h1 className="page-title">Attendance Tracking</h1>
          <p className="page-subtitle">Mark and view student daily attendance.</p>
        </div>
        <div className="header-actions">
          <div className="flex items-center gap-2 px-3 py-2 border rounded-lg bg-white">
            <CalendarIcon size={18} className="text-muted" />
            <input 
              type="date" 
              value={date} 
              onChange={(e) => setDate(e.target.value)}
              className="border-none outline-none text-sm font-medium"
            />
          </div>
          <button className="btn-icon" onClick={loadData} disabled={loading} title="Refresh">
            <RefreshCw size={18} className={loading ? 'spin' : ''} />
          </button>
          <button className="btn-primary">
            Save Attendance
          </button>
        </div>
      </div>

      <div className="card table-wrapper">
        <div className="table-toolbar">
          <div className="search-bar" style={{ width: '300px' }}>
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search student name..." />
          </div>
          <button className="btn-icon" title="Filter Class">
            <Filter size={18} />
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Grade</th>
                <th>Status</th>
                <th>Mark</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-8">
                    <div className="flex justify-center items-center gap-2">
                      <RefreshCw size={20} className="spin text-accent" />
                      <span className="text-muted">Loading students...</span>
                    </div>
                  </td>
                </tr>
              ) : students.length > 0 ? (
                students.map((student) => (
                  <tr key={student.id}>
                    <td className="font-medium text-primary-dark">{student.rollNo}</td>
                    <td className="font-medium">{student.name}</td>
                    <td>{student.grade}</td>
                    <td>
                      <span className="badge active">Present</span>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn-secondary text-sm" style={{ padding: '4px 12px', borderColor: 'var(--success)', color: 'var(--success)' }}>P</button>
                        <button className="btn-secondary text-sm" style={{ padding: '4px 12px' }}>A</button>
                        <button className="btn-secondary text-sm" style={{ padding: '4px 12px' }}>L</button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-muted">
                    No students found.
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

export default Attendance;
