import React from 'react';
import MovieCard from './MovieCard';

function MovieList({ movies, searchQuery, onEdit, onDelete }) {
  if (movies.length === 0) {
    return (
      <div className="empty-state">
        <h3>🎭 No Movies Found</h3>
        <p>
          {searchQuery 
            ? "Try a different search term" 
            : "Add your first movie to get started!"}
        </p>
      </div>
    );
  }

  return (
    <div className="movies-grid">
      {movies.map(movie => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default MovieList;
