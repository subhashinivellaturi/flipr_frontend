import React, { useState } from 'react';
import { newsletterService } from '../services';
import '../styles/Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await newsletterService.subscribe(email);
      setMessage({ type: 'success', text: 'Subscribed successfully!' });
      setEmail('');
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ 
        type: 'danger', 
        text: error.response?.data?.message || 'Failed to subscribe. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="newsletter-section py-5">
      <div className="container">
        <div className="newsletter-container">
          <h3 className="newsletter-title">Subscribe to Our Newsletter</h3>
          <p className="newsletter-subtitle">Get the latest updates and news delivered to your inbox</p>
          {message && (
            <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
              {message.text}
              <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
            </div>
          )}
          <form onSubmit={handleSubmit} className="newsletter-form">
            <div className="input-group">
              <label htmlFor="newsletter-email" className="visually-hidden">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address for newsletter subscription"
                required
              />
              <button className="btn btn-primary" type="submit" disabled={loading} aria-label="Subscribe to newsletter">
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
