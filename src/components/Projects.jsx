import React, { useEffect, useState } from 'react';
import { projectService } from '../services';
import Pagination from './Pagination';
import '../styles/Projects.css';

// Import fallback section images
import sectionImg1 from '../assets/images/sections/pexels-andres-ayrton-6578391.svg';
import sectionImg2 from '../assets/images/sections/pexels-brett-sayles-2881232-1.svg';
import sectionImg3 from '../assets/images/sections/pexels-brett-sayles-2881232-2.svg';
import sectionImg4 from '../assets/images/sections/pexels-brett-sayles-2881232-3.svg';
import sectionImg5 from '../assets/images/sections/pexels-brett-sayles-2881232.svg';
import sectionImg6 from '../assets/images/sections/pexels-fauxels-3182834.svg';
// Gemini sample project images
import gemini1 from '../assets/images/gemini-images/gemini-image-1-1.png';
import gemini2 from '../assets/images/gemini-images/gemini-image-2-1.png';
import gemini3 from '../assets/images/gemini-images/gemini-image-3-1.png';
import gemini4 from '../assets/images/gemini-images/gemini-image-4-1.png';
import gemini5 from '../assets/images/gemini-images/gemini-image-5-1.png';
import gemini6 from '../assets/images/gemini-images/gemini-image-6-1.png';
import gemini7 from '../assets/images/gemini-images/gemini-image-7-1.png';

const sectionImages = [sectionImg1, sectionImg2, sectionImg3, sectionImg4, sectionImg5, sectionImg6];
const PROJECTS_PER_PAGE = 6;

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Fallback sample projects (uses Gemini extracted images)
  const sampleProjects = [
    { id: 'g1', image: gemini1, name: 'Design Concept', description: 'Creative AI-generated design mockup with modern layout' },
    { id: 'g2', image: gemini5, name: 'Brand Identity', description: 'Logo and brand concept exploration for visual identity' },
    { id: 'g3', image: gemini4, name: 'Visual Style Guide', description: 'Color, typography and UI patterns documentation' },
    { id: 'g4', image: gemini2, name: 'UI Component Set', description: 'Reusable UI components and design system elements' },
    { id: 'g5', image: gemini3, name: 'Layout Prototype', description: 'Responsive layout prototype for web applications' },
    { id: 'g6', image: gemini7, name: 'Wireframe Mockup', description: 'Initial wireframe mockups for user interface flows' },
    { id: 'g7', image: gemini6, name: 'User Flow Diagram', description: 'User journey and interaction flow visualization' }
  ];

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      console.log('Fetching projects...');
      const response = await projectService.getProjects(1, 100); // Fetch more for client-side pagination
      console.log('Projects response:', response);
      setProjects(response.data.data || []);
      setError(null);
      setCurrentPage(1);
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  // Prepare data for current page
  const displayProjects = projects.length === 0 ? sampleProjects : projects;
  const totalPages = Math.ceil(displayProjects.length / PROJECTS_PER_PAGE);
  const startIdx = (currentPage - 1) * PROJECTS_PER_PAGE;
  const endIdx = startIdx + PROJECTS_PER_PAGE;
  const currentProjects = displayProjects.slice(startIdx, endIdx);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Scroll to projects section
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status" aria-label="Loading projects"></div>
      </div>
    );
  }

  return (
    <section id="projects" className="projects-section py-5">
      <div className="container">
        <h2 className="section-title text-center mb-4">Our Projects</h2>
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        
        {/* Projects Grid */}
        <div className="projects-grid">
          {currentProjects.map((project, index) => (
            <div key={project._id || project.id || index} className="project-card-wrapper">
              <div className="project-card">
                <div className="project-image-container">
                  <img 
                    src={project.imageUrl || project.image || sectionImages[index % sectionImages.length]} 
                    alt={`${project.name} - ${project.description}`}
                    loading="lazy"
                    className="project-image"
                    onError={(e) => {
                      e.target.src = sectionImages[index % sectionImages.length];
                    }}
                  />
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <button 
                    className="project-btn"
                    aria-label={`Read more about ${project.name}`}
                  >
                    Read More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </section>
  );
};

export default Projects;
