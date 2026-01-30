import React, { useState, useEffect } from 'react';
import { contactService } from '../services';
import { exportToCSV } from '../utils/adminUtils';

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchContacts(currentPage);
  }, [currentPage]);

  const fetchContacts = async (page) => {
    try {
      setLoading(true);
      const response = await contactService.getContacts(page, 10);
      setContacts(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
    } catch (error) {
      setMessage({ type: 'danger', text: 'Failed to load contacts' });
    } finally {
      setLoading(false);
    }
  };

  const filteredContacts = contacts.filter(contact =>
    contact.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await contactService.deleteContact(id);
        setMessage({ type: 'success', text: 'Contact deleted successfully!' });
        fetchContacts(currentPage);
      } catch (error) {
        setMessage({ type: 'danger', text: 'Failed to delete contact' });
      }
    }
  };

  const handleExport = () => {
    const exportData = filteredContacts.map(contact => ({
      'Full Name': contact.fullName,
      'Email': contact.email,
      'Mobile': contact.mobileNumber,
      'City': contact.city,
      'Submitted At': new Date(contact.createdAt).toLocaleString()
    }));
    exportToCSV(exportData, 'contact_submissions.csv');
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Contact Form Submissions</h3>
        <div className="d-flex gap-3">
          <button 
            className="btn btn-success"
            onClick={handleExport}
            disabled={filteredContacts.length === 0}
          >
            Export to CSV
          </button>
          <div className="search-container">
            <input
              type="text"
              className="form-control"
              placeholder="Search by name, email, or city..."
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
        ) : filteredContacts.length === 0 ? (
          <p className="p-3 text-muted">
            {contacts.length === 0 ? 'No contact submissions yet.' : 'No contacts match your search.'}
          </p>
        ) : (
          filteredContacts.map(contact => (
            <div key={contact._id} className="data-item">
              <div className="data-content" style={{ flex: 1 }}>
                <h6>{contact.fullName}</h6>
                <p><strong>Email:</strong> {contact.email}</p>
                <p><strong>Mobile:</strong> {contact.mobileNumber}</p>
                <p><strong>City:</strong> {contact.city}</p>
                <small className="text-muted">{new Date(contact.createdAt).toLocaleString()}</small>
              </div>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleDelete(contact._id)}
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

export default AdminContacts;
