import React, { useState } from 'react';
import '../styles/ImageUpload.css';

const ImageUpload = ({ onImageSelect, label = 'Upload Image', acceptedFormats = '.jpg,.jpeg,.png' }) => {
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      processImage(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      processImage(file);
    }
  };

  const processImage = (file) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size should be less than 5MB');
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      onImageSelect(file);
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    setPreview(null);
    onImageSelect(null);
  };

  return (
    <div className="image-upload-container">
      <label className="image-upload-label">{label}</label>
      
      {preview ? (
        <div className="image-preview-wrapper">
          <img src={preview} alt="Preview" className="image-preview" />
          <button type="button" className="remove-btn" onClick={handleRemove}>
            Remove Image
          </button>
        </div>
      ) : (
        <div
          className={`image-upload-area ${isDragging ? 'dragging' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept={acceptedFormats}
            onChange={handleImageChange}
            id="image-input"
            className="image-input-hidden"
          />
          <label htmlFor="image-input" className="image-upload-label-area">
            <div className="upload-icon">📸</div>
            <p>Drag and drop your image here or click to select</p>
            <small>Supported: JPG, PNG (Max 5MB)</small>
          </label>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
