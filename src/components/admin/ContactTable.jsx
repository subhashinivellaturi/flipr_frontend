import React, { useState, useEffect } from 'react';
import { contactService } from '../../services/apiService';
import '../../styles/admin/ContactTable.css';

const ContactTable = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    fetchContacts();
  }, [page, statusFilter]);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const data = await contactService.getContacts(page, 20, statusFilter);
      setContacts(data.data);
      setPagination(data.pagination);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await contactService.updateContact(id, newStatus);
      fetchContacts();
    } catch (err) {
      alert('Error updating status: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await contactService.deleteContact(id);
      fetchContacts();
    } catch (err) {
      alert('Error deleting contact: ' + err.message);
    }
  };

  if (loading) return <div className="loading">Loading contacts...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="contact-table-container">
      <h3>Contact Form Responses</h3>

      <div className="table-controls">
        <select 
          value={statusFilter} 
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="filter-select"
        >
          <option value="">All Statuses</option>
          <option value="new">New</option>
          <option value="read">Read</option>
          <option value="replied">Replied</option>
        </select>
      </div>

      <table className="contact-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>City</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map(contact => (
            <tr key={contact._id}>
              <td>{contact.fullName}</td>
              <td>{contact.email}</td>
              <td>{contact.mobileNumber}</td>
              <td>{contact.city}</td>
              <td>{new Date(contact.createdAt).toLocaleDateString()}</td>
              <td>
                <select 
                  value={contact.status}
                  onChange={(e) => handleStatusUpdate(contact._id, e.target.value)}
                  className={`status-select status-${contact.status}`}
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                </select>
              </td>
              <td>
                <button 
                  onClick={() => handleDelete(contact._id)}
                  className="delete-btn"
                >
                  Delete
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

export default ContactTable;
