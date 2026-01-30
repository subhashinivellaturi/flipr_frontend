import React, { useState, useEffect } from 'react';
import { subscriptionService } from '../../services/apiService';
import '../../styles/admin/SubscriptionTable.css';

const SubscriptionTable = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    fetchSubscriptions();
  }, [page]);

  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      const data = await subscriptionService.getSubscriptions(page, 50);
      setSubscriptions(data.data);
      setPagination(data.pagination);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await subscriptionService.deleteSubscription(id);
      fetchSubscriptions();
    } catch (err) {
      alert('Error deleting subscription: ' + err.message);
    }
  };

  if (loading) return <div className="loading">Loading subscriptions...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="subscription-table-container">
      <h3>Newsletter Subscriptions ({pagination.total})</h3>

      <table className="subscription-table">
        <thead>
          <tr>
            <th>Email</th>
            <th>Status</th>
            <th>Subscribed Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {subscriptions.map(sub => (
            <tr key={sub._id}>
              <td>{sub.email}</td>
              <td>
                <span className={`badge badge-${sub.status}`}>
                  {sub.status}
                </span>
              </td>
              <td>{new Date(sub.createdAt).toLocaleDateString()}</td>
              <td>
                <button 
                  onClick={() => handleDelete(sub._id)}
                  className="delete-btn"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="table-pagination">
        <button 
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>
        <span>Page {page} of {pagination.pages}</span>
        <button 
          disabled={page === pagination.pages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default SubscriptionTable;
