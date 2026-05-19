import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { fetchStudents } from '../services/api';
import { Search, Plus, Filter, RefreshCw, MoreVertical, X } from 'lucide-react';
import './TableLayout.css';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchStudents();
      setStudents(data);
    } catch (error) {
      console.error("Failed to load students", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddStudent = (e) => {
    e.preventDefault();
    // Logic to add student would go here
    setIsModalOpen(false);
  };

  return (
    <div className="page-container students-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Students Directory</h1>
          <p className="page-subtitle">Manage and view all registered students.</p>
        </div>
        <div className="header-actions">
          <button className="btn-icon" onClick={loadData} disabled={loading} title="Refresh">
            <RefreshCw size={18} className={loading ? 'spin' : ''} />
          </button>
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} />
            Add Student
          </button>
        </div>
      </div>

      <div className="card table-wrapper">
        <div className="table-toolbar">
          <div className="search-bar" style={{ width: '300px' }}>
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search by name or ID..." />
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
                <th>Roll No</th>
                <th>Grade</th>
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
                      <span className="text-muted">Fetching students data...</span>
                    </div>
                  </td>
                </tr>
              ) : students.length > 0 ? (
                students.map((student) => (
                  <tr key={student.id}>
                    <td className="font-medium text-primary-dark">{student.id}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar-small">
                          {student.name.charAt(0)}
                        </div>
                        <span className="font-medium">{student.name}</span>
                      </div>
                    </td>
                    <td>{student.rollNo}</td>
                    <td>{student.grade}</td>
                    <td>
                      <span className={`badge ${student.status.toLowerCase()}`}>
                        {student.status}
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
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="table-pagination">
          <span className="text-sm text-muted">Showing 1 to {students.length} of {students.length} entries</span>
          <div className="pagination-controls">
            <button className="btn-secondary" disabled>Previous</button>
            <button className="btn-primary" style={{ padding: '6px 12px' }}>1</button>
            <button className="btn-secondary" disabled>Next</button>
          </div>
        </div>
      </div>

      {/* Add Student Modal */}
      {isModalOpen && createPortal(
        <div className="modal-overlay">
          <div className="modal-content animate-slide-up">
            <div className="modal-header">
              <h2>Add New Student</h2>
              <button className="btn-icon-small" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleAddStudent} className="modal-form">
              <div className="form-grid">
                <div className="input-group full-width">
                  <label>Full Name</label>
                  <input type="text" placeholder="e.g. John Doe" required />
                </div>
                <div className="input-group">
                  <label>Grade/Class</label>
                  <select required>
                    <option value="">Select Grade</option>
                    <option>9th Grade</option>
                    <option>10th Grade</option>
                    <option>11th Grade</option>
                    <option>12th Grade</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Roll Number</label>
                  <input type="text" placeholder="e.g. 106" required />
                </div>
                <div className="input-group">
                  <label>Date of Birth</label>
                  <input type="date" required />
                </div>
                <div className="input-group">
                  <label>Status</label>
                  <select defaultValue="Active">
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Student
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default Students;
