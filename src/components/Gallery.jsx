import React, { useState, useEffect } from 'react';
import '../styles/Gallery.css';
import Pagination from './Pagination';
import screenshot1 from '../assets/images/pdf-images/pdf-screenshot-1.png';
import screenshot2 from '../assets/images/pdf-images/pdf-screenshot-2.png';
import gemini1 from '../assets/images/gemini-images/gemini-image-1-1.png';
import gemini2 from '../assets/images/gemini-images/gemini-image-2-1.png';
import gemini3 from '../assets/images/gemini-images/gemini-image-3-1.png';
import gemini4 from '../assets/images/gemini-images/gemini-image-4-1.png';
import gemini5 from '../assets/images/gemini-images/gemini-image-5-1.png';
import gemini6 from '../assets/images/gemini-images/gemini-image-6-1.png';
import gemini7 from '../assets/images/gemini-images/gemini-image-7-1.png';

const GALLERY_PER_PAGE = 8;

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const images = [
    // Screenshot images
    {
      id: 1,
      src: screenshot1,
      title: 'Interface Design',
      description: 'Modern and intuitive user interface design',
      category: 'screenshots'
    },
    {
      id: 2,
      src: screenshot2,
      title: 'Dashboard View',
      description: 'Comprehensive dashboard with analytics',
      category: 'screenshots'
    },
    // Gemini AI-generated images
    {
      id: 3,
      src: gemini1,
      title: 'Design Concept 1',
      description: 'Creative AI-generated design concept',
      category: 'ai-designs'
    },
    {
      id: 4,
      src: gemini2,
      title: 'UI Component Set',
      description: 'Reusable UI component collection',
      category: 'ai-designs'
    },
    {
      id: 5,
      src: gemini3,
      title: 'Layout Prototype',
      description: 'Responsive layout prototype design',
      category: 'ai-designs'
    },
    {
      id: 6,
      src: gemini4,
      title: 'Visual Style Guide',
      description: 'Comprehensive visual style guide',
      category: 'ai-designs'
    },
    {
      id: 7,
      src: gemini5,
      title: 'Brand Identity',
      description: 'Brand identity and logo concepts',
      category: 'ai-designs'
    },
    {
      id: 8,
      src: gemini6,
      title: 'User Flow Diagram',
      description: 'User interaction flow visualization',
      category: 'ai-designs'
    },
    {
      id: 9,
      src: gemini7,
      title: 'Wireframe Mockup',
      description: 'Interactive wireframe mockup design',
      category: 'ai-designs'
    }
  ];

  const filteredImages = activeCategory === 'all' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  // Pagination logic
  const totalPages = Math.ceil(filteredImages.length / GALLERY_PER_PAGE);
  const startIdx = (currentPage - 1) * GALLERY_PER_PAGE;
  const endIdx = startIdx + GALLERY_PER_PAGE;
  const displayImages = filteredImages.slice(startIdx, endIdx);

  // Handle category filter and reset pagination
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  // Handle page change with smooth scroll
  const handlePageChange = (page) => {
    setCurrentPage(page);
    const gallerySection = document.getElementById('gallery-section');
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="gallery-section" id="gallery-section">
      <div className="container">
        <h2 className="gallery-title">Design Concepts & Work Gallery</h2>
        <p className="gallery-subtitle">Browse our project screenshots and AI-generated design concepts</p>
        
        {/* Category Filter */}
        <div className="gallery-filters" role="group" aria-label="Gallery category filters">
          <button 
            className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('all')}
            aria-pressed={activeCategory === 'all'}
          >
            All Works
          </button>
          <button 
            className={`filter-btn ${activeCategory === 'screenshots' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('screenshots')}
            aria-pressed={activeCategory === 'screenshots'}
          >
            Screenshots
          </button>
          <button 
            className={`filter-btn ${activeCategory === 'ai-designs' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('ai-designs')}
            aria-pressed={activeCategory === 'ai-designs'}
          >
            AI Designs
          </button>
        </div>
        
        <div className="gallery-grid">
          {displayImages.map((image) => (
            <div key={image.id} className="gallery-item">
              <div className="gallery-image-wrapper">
                <img
                  src={image.src}
                  alt={`${image.title} - ${image.description}`}
                  className="gallery-image"
                  loading="lazy"
                  onClick={() => setSelectedImage(image)}
                />
                <div className="gallery-overlay">
                  <button 
                    className="view-btn"
                    onClick={() => setSelectedImage(image)}
                    aria-label={`View full size: ${image.title}`}
                  >
                    View Full Size
                  </button>
                </div>
              </div>
              <div className="gallery-info">
                <h3 className="gallery-item-title">{image.title}</h3>
                <p className="gallery-item-desc">{image.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="gallery-pagination">
            <Pagination 
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>

      {/* Modal for full-size image */}
      {selectedImage && (
        <div 
          className="gallery-modal" 
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Full size image view"
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
            >
              ✕
            </button>
            <img
              src={selectedImage.src}
              alt={`${selectedImage.title} - ${selectedImage.description}`}
              className="modal-image"
            />
            <div className="modal-info">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
