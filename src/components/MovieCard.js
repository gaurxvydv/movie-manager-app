import React from 'react';

function MovieCard({ movie, onEdit, onDelete }) {
  return (
    <div className="movie-card">
      <div className="movie-poster">
        {movie.poster ? (
          <img src={movie.poster} alt={movie.title} />
        ) : (
          <div className="movie-poster-placeholder">
            🎬
          </div>
        )}
      </div>
      <div className="movie-info">
        <div className="movie-title">{movie.title}</div>
        <div className="movie-details">
          <div className="movie-detail-item">
            <strong>⭐ Rating:</strong>
            <span className="rating">{movie.rating}/10</span>
          </div>
          <div className="movie-detail-item">
            <strong>🎭 Genre:</strong>
            <span>{movie.genre}</span>
          </div>
          <div className="movie-detail-item">
            <strong>⏱️ Duration:</strong>
            <span>{movie.duration} min</span>
          </div>
          <div className="movie-detail-item">
            <strong>🗣️ Language:</strong>
            <span>{movie.language}</span>
          </div>
        </div>
      </div>
      <div className="movie-actions">
        <button 
          className="btn btn-edit"
          onClick={() => onEdit(movie)}
        >
          ✏️ Edit
        </button>
        <button 
          className="btn btn-delete"
          onClick={() => onDelete(movie.id)}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
