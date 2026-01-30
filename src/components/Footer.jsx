import React from 'react';
import '../styles/Footer.css';
import linkedinIcon from '../assets/icons/Linkedin.svg';
import homeIcon from '../assets/icons/home.svg';

const Footer = () => {
  return (
    <footer className="footer bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="mb-0">&copy; 2024 Portfolio. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-center text-md-end mt-3 mt-md-0">
            <div className="social-icons">
              <a href="#" className="me-3" title="Home">
                <img src={homeIcon} alt="Home" style={{ height: '20px', width: '20px' }} />
              </a>
              <a href="#" title="LinkedIn">
                <img src={linkedinIcon} alt="LinkedIn" style={{ height: '20px', width: '20px' }} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
