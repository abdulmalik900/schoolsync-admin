import React, { useState, useEffect } from 'react';
import { fetchFees } from '../services/api';
import { Search, Plus, Filter, RefreshCw, MoreVertical } from 'lucide-react';
import './TableLayout.css';

const Fees = () => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchFees();
      setFees(data);
    } catch (error) {
      console.error("Failed to load fees", error);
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
          <h1 className="page-title">Fees & Payments</h1>
          <p className="page-subtitle">Track student payments, invoices, and dues.</p>
        </div>
        <div className="header-actions">
          <button className="btn-icon" onClick={loadData} disabled={loading} title="Refresh">
            <RefreshCw size={18} className={loading ? 'spin' : ''} />
          </button>
          <button className="btn-primary">
            <Plus size={18} />
            Generate Invoice
          </button>
        </div>
      </div>

      <div className="card table-wrapper">
        <div className="table-toolbar">
          <div className="search-bar" style={{ width: '300px' }}>
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search by student or ID..." />
          </div>
          <button className="btn-icon" title="Filter">
            <Filter size={18} />
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Student</th>
                <th>Amount</th>
                <th>Due Date</th>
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
                      <span className="text-muted">Fetching fees data...</span>
                    </div>
                  </td>
                </tr>
              ) : fees.length > 0 ? (
                fees.map((fee) => (
                  <tr key={fee.id}>
                    <td className="font-medium text-primary-dark">{fee.id}</td>
                    <td className="font-medium">{fee.student}</td>
                    <td className="text-primary-dark font-medium">{fee.amount}</td>
                    <td>{fee.dueDate}</td>
                    <td>
                      <span className={`badge ${fee.status.toLowerCase()}`}>
                        {fee.status}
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
                    No records found.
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

export default Fees;
