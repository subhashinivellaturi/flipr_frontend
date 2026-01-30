import React, { useEffect, useState } from 'react';
import { clientService } from '../services';
import '../styles/Clients.css';

// Import fallback client profile images (using decorative ellipses)
import clientImg1 from '../assets/images/decorations/Ellipse 11.svg';
import clientImg2 from '../assets/images/decorations/Ellipse 12.svg';
import clientImg3 from '../assets/images/decorations/Ellipse 13.svg';
import clientImg4 from '../assets/images/decorations/Ellipse 28.svg';
import clientImg5 from '../assets/images/decorations/Ellipse 29.svg';
import clientImg6 from '../assets/images/decorations/Ellipse 31.svg';

const clientImages = [clientImg1, clientImg2, clientImg3, clientImg4, clientImg5, clientImg6];

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      setLoading(true);
      console.log('Fetching clients...');
      const response = await clientService.getClients(1, 6);
      console.log('Clients response:', response);
      setClients(response.data.data || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching clients:', err);
      setError('Failed to load clients');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-5"><div className="spinner-border"></div></div>;
  }

  return (
    <section id="clients" className="clients-section py-5">
      <div className="container">
        <h2 className="section-title text-center mb-4">Happy Clients</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="row">
          {clients.length === 0 ? (
            <div className="col-12 text-center">
              <p className="text-muted">No clients available yet.</p>
            </div>
          ) : (
            clients.map((client, index) => (
              <div key={client._id} className="col-md-6 col-lg-4 mb-4">
                <div className="client-card card text-center h-100 shadow-sm">
                  <img 
                    src={client.imageUrl || client.image || clientImages[index % clientImages.length]} 
                    alt={`${client.name}, ${client.designation}, client testimonial`} 
                    className="client-image rounded-circle mx-auto mt-4"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = clientImages[index % clientImages.length];
                    }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{client.name}</h5>
                    <p className="client-designation text-primary small">{client.designation}</p>
                    <p className="card-text text-muted">{client.description}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Clients;
