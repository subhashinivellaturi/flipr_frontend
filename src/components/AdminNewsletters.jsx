import React, { useState, useEffect } from 'react';
import { newsletterService } from '../services';
import { exportToCSV } from '../utils/adminUtils';

const AdminNewsletters = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSubscribers(currentPage);
  }, [currentPage]);

  const fetchSubscribers = async (page) => {
    try {
      setLoading(true);
      const response = await newsletterService.getSubscribers(page, 10);
      setSubscribers(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
    } catch (error) {
      setMessage({ type: 'danger', text: 'Failed to load subscribers' });
    } finally {
      setLoading(false);
    }
  };

  const filteredSubscribers = subscribers.filter(subscriber =>
    subscriber.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await newsletterService.deleteSubscriber(id);
        setMessage({ type: 'success', text: 'Subscriber deleted successfully!' });
        fetchSubscribers(currentPage);
      } catch (error) {
        setMessage({ type: 'danger', text: 'Failed to delete subscriber' });
      }
    }
  };

  const handleExport = () => {
    const exportData = filteredSubscribers.map(subscriber => ({
      'Email': subscriber.email,
      'Subscribed At': new Date(subscriber.subscribedAt).toLocaleString()
    }));
    exportToCSV(exportData, 'newsletter_subscribers.csv');
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Newsletter Subscribers</h3>
        <div className="d-flex gap-3">
          <button 
            className="btn btn-success"
            onClick={handleExport}
            disabled={filteredSubscribers.length === 0}
          >
            Export to CSV
          </button>
          <div className="search-container">
            <input
              type="text"
              className="form-control"
              placeholder="Search by email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {message && (
        <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
          {message.text}
          <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
        </div>
      )}

      <div className="data-list">
        {loading ? (
          <p className="p-3">Loading...</p>
        ) : filteredSubscribers.length === 0 ? (
          <p className="p-3 text-muted">
            {subscribers.length === 0 ? 'No subscribers yet.' : 'No subscribers match your search.'}
          </p>
        ) : (
          filteredSubscribers.map(subscriber => (
            <div key={subscriber._id} className="data-item">
              <div className="data-content" style={{ flex: 1 }}>
                <h6>{subscriber.email}</h6>
                <small className="text-muted">Subscribed: {new Date(subscriber.subscribedAt).toLocaleString()}</small>
              </div>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleDelete(subscriber._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      <div className="pagination-container">
        <button
          className="pagination-btn"
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        ))}
        <button
          className="pagination-btn"
          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AdminNewsletters;
