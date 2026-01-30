import React, { useState } from 'react';
import { projectService } from '../../services/apiService';
import ImageUpload from '../ImageUpload';
import '../../styles/admin/ProjectManagement.css';

const ProjectManagement = ({ onProjectAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    link: '',
    technologies: ''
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
      formDataToSend.append('description', formData.description);
      formDataToSend.append('link', formData.link);
      formDataToSend.append('technologies', formData.technologies);

      await projectService.createProject(formDataToSend);
      setMessage({ type: 'success', text: 'Project added successfully!' });
      setFormData({ name: '', description: '', link: '', technologies: '' });
      setImage(null);
      
      if (onProjectAdded) onProjectAdded();
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="management-panel">
      <h3>Add New Project</h3>
      
      {message && <div className={`message ${message.type}`}>{message.text}</div>}

      <form onSubmit={handleSubmit} className="management-form">
        <div className="form-group">
          <label>Project Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter project name"
          />
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="4"
            placeholder="Enter project description"
          />
        </div>

        <div className="form-group">
          <label>Project Link</label>
          <input
            type="url"
            name="link"
            value={formData.link}
            onChange={handleChange}
            placeholder="https://example.com"
          />
        </div>

        <div className="form-group">
          <label>Technologies (comma-separated)</label>
          <input
            type="text"
            name="technologies"
            value={formData.technologies}
            onChange={handleChange}
            placeholder="React, Node.js, MongoDB"
          />
        </div>

        <ImageUpload 
          onImageSelect={setImage} 
          label="Project Image (450x350)"
        />

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Adding Project...' : 'Add Project'}
        </button>
      </form>
    </div>
  );
};

export default ProjectManagement;
