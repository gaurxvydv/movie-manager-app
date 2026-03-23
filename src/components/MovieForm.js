import React, { useState, useEffect } from 'react';

function MovieForm({ editingMovie, onAddMovie, onUpdateMovie, onCancelEdit }) {
  const [formData, setFormData] = useState({
    title: "",
    rating: "",
    genre: "",
    duration: "",
    language: "",
    poster: ""
  });

  // Update form when editing movie changes
  useEffect(() => {
    if (editingMovie) {
      setFormData({
        title: editingMovie.title,
        rating: editingMovie.rating,
        genre: editingMovie.genre,
        duration: editingMovie.duration,
        language: editingMovie.language,
        poster: editingMovie.poster || ""
      });
    }
  }, [editingMovie]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          poster: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.rating || !formData.genre || !formData.duration || !formData.language) {
      alert("Please fill all required fields!");
      return;
    }

    if (editingMovie) {
      onUpdateMovie(formData);
    } else {
      onAddMovie(formData);
    }

    // Reset form
    resetForm();
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: "",
      rating: "",
      genre: "",
      duration: "",
      language: "",
      poster: ""
    });
  };

  return (
    <div className="form-section">
      <h2>
        {editingMovie ? "✏️ Edit Movie" : "➕ Add New Movie"}
        {editingMovie && <span className="badge">Editing</span>}
      </h2>

      {editingMovie && (
        <div className="edit-mode-indicator">
          ⚠️ Editing: {editingMovie.title}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Movie Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Enter movie title"
            required
          />
        </div>

        <div className="form-group">
          <label>Rating (0-10) *</label>
          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleInputChange}
            placeholder="e.g., 8.5"
            step="0.1"
            min="0"
            max="10"
            required
          />
        </div>

        <div className="form-group">
          <label>Genre *</label>
          <input
            type="text"
            name="genre"
            value={formData.genre}
            onChange={handleInputChange}
            placeholder="e.g., Action, Drama"
            required
          />
        </div>

        <div className="form-group">
          <label>Duration (minutes) *</label>
          <input
            type="number"
            name="duration"
            value={formData.duration}
            onChange={handleInputChange}
            placeholder="e.g., 120"
            min="1"
            required
          />
        </div>

        <div className="form-group">
          <label>Language *</label>
          <input
            type="text"
            name="language"
            value={formData.language}
            onChange={handleInputChange}
            placeholder="e.g., English, Hindi"
            required
          />
        </div>

        <div className="form-group">
          <label>Movie Poster</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
          />
          <div className="poster-preview">
            {formData.poster ? (
              <img src={formData.poster} alt="Poster preview" />
            ) : (
              <div className="poster-preview-placeholder">
                📸 No poster selected
              </div>
            )}
          </div>
        </div>

        <button type="submit" className="btn btn-primary">
          {editingMovie ? "💾 Save Changes" : "➕ Add Movie"}
        </button>

        {editingMovie && (
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={onCancelEdit}
          >
            ❌ Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
}

export default MovieForm;
