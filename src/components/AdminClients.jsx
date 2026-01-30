import React, { useState, useEffect } from 'react';
import { clientService } from '../services';

const AdminClients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    designation: '',
    image: null
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchClients(currentPage);
  }, [currentPage]);

  const fetchClients = async (page) => {
    try {
      setLoading(true);
      const response = await clientService.getClients(page, 5);
      setClients(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
    } catch (error) {
      setMessage({ type: 'danger', text: 'Failed to load clients' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData(prev => ({ ...prev, image: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Client-side validation
    if (formData.name.length > 100) {
      setMessage({ type: 'danger', text: 'Client name cannot exceed 100 characters' });
      return;
    }
    if (formData.description.length > 300) {
      setMessage({ type: 'danger', text: 'Description cannot exceed 300 characters' });
      return;
    }
    if (formData.designation.length > 100) {
      setMessage({ type: 'danger', text: 'Designation cannot exceed 100 characters' });
      return;
    }
    if (!formData.image && !editingId) {
      setMessage({ type: 'danger', text: 'Image is required' });
      return;
    }
    
    setLoading(true);
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('description', formData.description);
      data.append('designation', formData.designation);
      if (formData.image) data.append('image', formData.image);

      if (editingId) {
        await clientService.updateClient(editingId, data);
        setMessage({ type: 'success', text: 'Client updated successfully!' });
        setEditingId(null);
      } else {
        await clientService.createClient(data);
        setMessage({ type: 'success', text: 'Client created successfully!' });
      }

      setFormData({ name: '', description: '', designation: '', image: null });
      fetchClients(currentPage);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.errors?.[0]?.msg || 
                          'Failed to save client';
      setMessage({ type: 'danger', text: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await clientService.deleteClient(id);
        setMessage({ type: 'success', text: 'Client deleted successfully!' });
        fetchClients(currentPage);
      } catch (error) {
        setMessage({ type: 'danger', text: 'Failed to delete client' });
      }
    }
  };

  const handleEdit = (client) => {
    setFormData({
      name: client.name,
      description: client.description,
      designation: client.designation,
      image: null
    });
    setEditingId(client._id);
  };

  return (
    <div>
      <h3 className="mb-4">Client Management</h3>

      {message && (
        <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
          {message.text}
          <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-form">
        <h5 className="mb-3">{editingId ? 'Edit Client' : 'Add New Client'}</h5>
        <div className="mb-3">
          <label className="form-label">Client Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            maxLength="100"
          />
          <div className="form-text">{formData.name.length}/100 characters</div>
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            required
            maxLength="300"
          ></textarea>
          <div className="form-text">{formData.description.length}/300 characters</div>
        </div>
        <div className="mb-3">
          <label className="form-label">Designation</label>
          <input
            type="text"
            className="form-control"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            required
            maxLength="100"
          />
          <div className="form-text">{formData.designation.length}/100 characters</div>
        </div>
        <div className="mb-3">
          <label className="form-label">Image</label>
          <input
            type="file"
            className="form-control"
            name="image"
            onChange={handleChange}
            {...(editingId ? {} : { required: true })}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Saving...' : editingId ? 'Update Client' : 'Add Client'}
        </button>
        {editingId && (
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => {
              setEditingId(null);
              setFormData({ name: '', description: '', designation: '', image: null });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="data-list">
        <h5 className="p-3 mb-0">Clients</h5>
        {clients.length === 0 ? (
          <p className="p-3 text-muted">No clients yet.</p>
        ) : (
          clients.map(client => (
            <div key={client._id} className="data-item">
              <div style={{ display: 'flex', flex: 1, alignItems: 'center' }}>
                <img src={client.image} alt={client.name} style={{ borderRadius: '50%' }} />
                <div className="data-content">
                  <h6>{client.name}</h6>
                  <p><strong>{client.designation}</strong> - {client.description.substring(0, 80)}...</p>
                </div>
              </div>
              <button
                className="btn btn-sm btn-warning me-2"
                onClick={() => handleEdit(client)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleDelete(client._id)}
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

export default AdminClients;
