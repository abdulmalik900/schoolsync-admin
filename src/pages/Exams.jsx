import React, { useState, useEffect } from 'react';
import { fetchExams } from '../services/api';
import { Search, Plus, Filter, RefreshCw, MoreVertical } from 'lucide-react';
import './TableLayout.css';

const Exams = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchExams();
      setExams(data);
    } catch (error) {
      console.error("Failed to load exams", error);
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
          <h1 className="page-title">Exams & Results</h1>
          <p className="page-subtitle">Manage examination schedules and student results.</p>
        </div>
        <div className="header-actions">
          <button className="btn-icon" onClick={loadData} disabled={loading} title="Refresh">
            <RefreshCw size={18} className={loading ? 'spin' : ''} />
          </button>
          <button className="btn-primary">
            <Plus size={18} />
            Schedule Exam
          </button>
        </div>
      </div>

      <div className="card table-wrapper">
        <div className="table-toolbar">
          <div className="search-bar" style={{ width: '300px' }}>
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search exams or subjects..." />
          </div>
          <button className="btn-icon" title="Filter">
            <Filter size={18} />
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Exam ID</th>
                <th>Title</th>
                <th>Class</th>
                <th>Date</th>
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
                      <span className="text-muted">Fetching exams data...</span>
                    </div>
                  </td>
                </tr>
              ) : exams.length > 0 ? (
                exams.map((exam) => (
                  <tr key={exam.id}>
                    <td className="font-medium text-primary-dark">{exam.id}</td>
                    <td className="font-medium">{exam.title}</td>
                    <td>{exam.class}</td>
                    <td>{exam.date}</td>
                    <td>
                      <span className={`badge ${exam.status.toLowerCase()}`}>
                        {exam.status}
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
                    No exams found.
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

export default Exams;
