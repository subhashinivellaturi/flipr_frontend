import React, { useState, useEffect } from 'react';
import '../styles/Testimonials.css';

// Import local avatar images
import avatar1 from '../assets/images/decorations/Ellipse 11.svg';
import avatar2 from '../assets/images/decorations/Ellipse 12.svg';
import avatar3 from '../assets/images/decorations/Ellipse 13.svg';

// Sample testimonials data
const testimonialsData = [
  {
    id: 1,
    name: 'John Smith',
    position: 'CEO, TechCorp',
    message: 'Outstanding work! The project was delivered on time and exceeded our expectations. Highly recommend their services.',
    rating: 5,
    image: avatar1
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    position: 'Marketing Director, InnovateLabs',
    message: 'Professional, creative, and reliable. They transformed our vision into reality with exceptional attention to detail.',
    rating: 5,
    image: avatar2
  },
  {
    id: 3,
    name: 'Mike Chen',
    position: 'Founder, StartupXYZ',
    message: 'Great communication throughout the project. The final product was exactly what we needed. Will definitely work together again.',
    rating: 5,
    image: avatar3
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
    }, 5000); // Change testimonial every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="testimonials-section py-5">
      <div className="container">
        <h2 className="section-title text-center mb-5">What Our Clients Say</h2>
        <div className="testimonials-container">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <div className="rating mb-3">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <span key={i} className="star">⭐</span>
                ))}
              </div>
              <blockquote className="testimonial-message">
                "{currentTestimonial.message}"
              </blockquote>
              <div className="testimonial-author">
                <img 
                  src={currentTestimonial.image} 
                  alt={currentTestimonial.name} 
                  className="author-image"
                />
                <div className="author-info">
                  <h5 className="author-name">{currentTestimonial.name}</h5>
                  <p className="author-position">{currentTestimonial.position}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="testimonial-navigation">
            <button className="nav-btn prev-btn" onClick={prevTestimonial} aria-label="Previous testimonial">
              ‹
            </button>
            <div className="testimonial-indicators">
              {testimonialsData.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <button className="nav-btn next-btn" onClick={nextTestimonial} aria-label="Next testimonial">
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;