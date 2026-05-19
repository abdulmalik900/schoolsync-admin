import React, { useState, useEffect } from 'react';
import { fetchLibrary } from '../services/api';
import { Search, Plus, RefreshCw, MoreVertical } from 'lucide-react';
import './TableLayout.css';

const Library = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchLibrary();
      setBooks(data);
    } catch (error) {
      console.error("Failed to load library data", error);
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
          <h1 className="page-title">Library Management</h1>
          <p className="page-subtitle">Track books, issues, and returns.</p>
        </div>
        <div className="header-actions">
          <button className="btn-icon" onClick={loadData} disabled={loading} title="Refresh">
            <RefreshCw size={18} className={loading ? 'spin' : ''} />
          </button>
          <button className="btn-primary">
            <Plus size={18} />
            Add Book
          </button>
        </div>
      </div>

      <div className="card table-wrapper">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Book ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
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
                      <span className="text-muted">Fetching library data...</span>
                    </div>
                  </td>
                </tr>
              ) : books.length > 0 ? (
                books.map((book) => (
                  <tr key={book.id}>
                    <td className="font-medium text-primary-dark">{book.id}</td>
                    <td className="font-medium">{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.category}</td>
                    <td>
                      <span className={`badge ${book.status.toLowerCase()}`}>
                        {book.status}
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
                    No books found.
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

export default Library;
