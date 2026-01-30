import React, { useState } from 'react';
import { clientService } from '../../services/apiService';
import ImageUpload from '../ImageUpload';
import '../../styles/admin/ClientManagement.css';

const ClientManagement = ({ onClientAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    description: ''
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      setMessage({ type: 'error', text: 'Please upload an image' });
      return;
    }

    setLoading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('image', image);
      formDataToSend.append('name', formData.name);
      formDataToSend.append('designation', formData.designation);
      formDataToSend.append('description', formData.description);

      await clientService.createClient(formDataToSend);
      setMessage({ type: 'success', text: 'Client added successfully!' });
      setFormData({ name: '', designation: '', description: '' });
      setImage(null);
      
      if (onClientAdded) onClientAdded();
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="management-panel">
      <h3>Add New Client</h3>
      
      {message && <div className={`message ${message.type}`}>{message.text}</div>}

      <form onSubmit={handleSubmit} className="management-form">
        <div className="form-group">
          <label>Client Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter client name"
          />
        </div>

        <div className="form-group">
          <label>Designation *</label>
          <input
            type="text"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            required
            placeholder="Enter designation (e.g., CEO, Manager)"
          />
        </div>

        <div className="form-group">
          <label>Description/Testimonial *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="4"
            placeholder="Enter client testimonial or description"
          />
        </div>

        <ImageUpload 
          onImageSelect={setImage} 
          label="Client Image (300x300)"
        />

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Adding Client...' : 'Add Client'}
        </button>
      </form>
    </div>
  );
};

export default ClientManagement;
