import React, { useState, useEffect } from 'react';
import { projectService } from '../services';

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: null
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProjects(currentPage);
  }, [currentPage]);

  const fetchProjects = async (page) => {
    try {
      setLoading(true);
      const response = await projectService.getProjects(page, 5);
      setProjects(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
    } catch (error) {
      setMessage({ type: 'danger', text: 'Failed to load projects' });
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
      setMessage({ type: 'danger', text: 'Project name cannot exceed 100 characters' });
      return;
    }
    if (formData.description.length > 500) {
      setMessage({ type: 'danger', text: 'Description cannot exceed 500 characters' });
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
      if (formData.image) data.append('image', formData.image);

      if (editingId) {
        await projectService.updateProject(editingId, data);
        setMessage({ type: 'success', text: 'Project updated successfully!' });
        setEditingId(null);
      } else {
        await projectService.createProject(data);
        setMessage({ type: 'success', text: 'Project created successfully!' });
      }

      setFormData({ name: '', description: '', image: null });
      fetchProjects(currentPage);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.errors?.[0]?.msg || 
                          'Failed to save project';
      setMessage({ type: 'danger', text: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await projectService.deleteProject(id);
        setMessage({ type: 'success', text: 'Project deleted successfully!' });
        fetchProjects(currentPage);
      } catch (error) {
        setMessage({ type: 'danger', text: 'Failed to delete project' });
      }
    }
  };

  const handleEdit = (project) => {
    setFormData({ name: project.name, description: project.description, image: null });
    setEditingId(project._id);
  };

  return (
    <div>
      <h3 className="mb-4">Project Management</h3>

      {message && (
        <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
          {message.text}
          <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-form">
        <h5 className="mb-3">{editingId ? 'Edit Project' : 'Add New Project'}</h5>
        <div className="mb-3">
          <label className="form-label">Project Name</label>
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
            rows="4"
            value={formData.description}
            onChange={handleChange}
            required
            maxLength="500"
          ></textarea>
          <div className="form-text">{formData.description.length}/500 characters</div>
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
          {loading ? 'Saving...' : editingId ? 'Update Project' : 'Add Project'}
        </button>
        {editingId && (
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => {
              setEditingId(null);
              setFormData({ name: '', description: '', image: null });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="data-list">
        <h5 className="p-3 mb-0">Projects</h5>
        {projects.length === 0 ? (
          <p className="p-3 text-muted">No projects yet.</p>
        ) : (
          projects.map(project => (
            <div key={project._id} className="data-item">
              <div style={{ display: 'flex', flex: 1, alignItems: 'center' }}>
                <img src={project.image} alt={project.name} />
                <div className="data-content">
                  <h6>{project.name}</h6>
                  <p>{project.description.substring(0, 80)}...</p>
                </div>
              </div>
              <button
                className="btn btn-sm btn-warning me-2"
                onClick={() => handleEdit(project)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleDelete(project._id)}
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

export default AdminProjects;
