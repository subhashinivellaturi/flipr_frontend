import React, { useState } from 'react';
import '../styles/Admin.css';
import AdminProjects from '../components/AdminProjects';
import AdminClients from '../components/AdminClients';
import AdminContacts from '../components/AdminContacts';
import AdminNewsletters from '../components/AdminNewsletters';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('projects');

  return (
    <div className="admin-container">
      <div className="admin-header bg-dark text-white py-3 mb-4">
        <div className="container">
          <h1>Admin Panel</h1>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-md-3 mb-4">
            <div className="admin-menu">
              <button
                className={`menu-btn ${activeTab === 'projects' ? 'active' : ''}`}
                onClick={() => setActiveTab('projects')}
              >
                Projects
              </button>
              <button
                className={`menu-btn ${activeTab === 'clients' ? 'active' : ''}`}
                onClick={() => setActiveTab('clients')}
              >
                Clients
              </button>
              <button
                className={`menu-btn ${activeTab === 'contacts' ? 'active' : ''}`}
                onClick={() => setActiveTab('contacts')}
              >
                Contact Forms
              </button>
              <button
                className={`menu-btn ${activeTab === 'newsletters' ? 'active' : ''}`}
                onClick={() => setActiveTab('newsletters')}
              >
                Newsletters
              </button>
            </div>
          </div>

          <div className="col-md-9">
            {activeTab === 'projects' && <AdminProjects />}
            {activeTab === 'clients' && <AdminClients />}
            {activeTab === 'contacts' && <AdminContacts />}
            {activeTab === 'newsletters' && <AdminNewsletters />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
