import React, { useState } from 'react';
import './App.css';
import MovieForm from './components/MovieForm';
import MovieList from './components/MovieList';
import SearchBar from './components/SearchBar';

function App() {
// Sample movies data
  const sampleMovies = [
    {
      id: 1,
      title: "Inception",
      rating: 8.8,
      genre: "Sci-Fi/Thriller",
      duration: 148,
      language: "English",
      poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg"
    },
    {
      id: 2,
      title: "Dangal",
      rating: 8.3,
      genre: "Sports/Drama",
      duration: 161,
      language: "Hindi",
      poster: "https://m.media-amazon.com/images/M/MV5BMTQ4MzQzMzM2Nl5BMl5BanBnXkFtZTgwMTQ1NzU3MDI@._V1_FMjpg_UX1000_.jpg"
    },
    {
      id: 3,
      title: "The Dark Knight",
      rating: 9.0,
      genre: "Action/Crime",
      duration: 152,
      language: "English",
      poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg"
    },
    {
      id: 4,
      title: "3 Idiots",
      rating: 8.4,
      genre: "Comedy/Drama",
      duration: 170,
      language: "Hindi",
      poster: "https://m.media-amazon.com/images/M/MV5BNTkyOGVjMGEtNmQzZi00NzFlLTlhOWQtODYyMDc2ZGJmYzFhXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg"
    },
    {
      id: 5,
      title: "Interstellar",
      rating: 8.7,
      genre: "Sci-Fi/Drama",
      duration: 169,
      language: "English",
      poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg"
    },
    {
      id: 6,
      title: "Spider-Man: No Way Home",
      rating: 8.2,
      genre: "Action/Superhero",
      duration: 148,
      language: "English",
      poster: "https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNTRjYi00OGExLWE2YzgtOGRmYjAxZTU3NzBiXkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_FMjpg_UX1000_.jpg"
    },
    {
      id: 7,
      title: "Avengers: Endgame",
      rating: 8.4,
      genre: "Action/Superhero",
      duration: 181,
      language: "English",
      poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_FMjpg_UX1000_.jpg"
    }
  ];

  const [movies, setMovies] = useState(sampleMovies);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingMovie, setEditingMovie] = useState(null);

  // Add new movie
  const handleAddMovie = (movieData) => {
    const newMovie = {
      ...movieData,
      id: Date.now(),
      rating: parseFloat(movieData.rating),
      duration: parseInt(movieData.duration)
    };
    setMovies([...movies, newMovie]);
  };

  // Update existing movie
  const handleUpdateMovie = (movieData) => {
    setMovies(movies.map(movie => 
      movie.id === editingMovie.id 
        ? { ...movieData, id: editingMovie.id }
        : movie
    ));
    setEditingMovie(null);
  };

  // Delete movie
  const handleDeleteMovie = (id) => {
    if (window.confirm("Are you sure you want to delete this movie?")) {
      setMovies(movies.filter(movie => movie.id !== id));
    }
  };

  // Edit movie
  const handleEditMovie = (movie) => {
    setEditingMovie(movie);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setEditingMovie(null);
  };

  // Filter movies based on search
  const filteredMovies = movies.filter(movie => {
    const query = searchQuery.toLowerCase();
    return (
      movie.title.toLowerCase().includes(query) ||
      movie.genre.toLowerCase().includes(query) ||
      movie.language.toLowerCase().includes(query)
    );
  });

  return (
    <div className="app-container">
      {/* Header */}
      <div className="header">
        <h1>🎬 Movie Manager App</h1>
         <p>A ReactJS Application for Managing Movies</p>
      </div>

      {/* Search Bar */}
      <SearchBar 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="main-content">
        {/* Form Section */}
        <MovieForm
          editingMovie={editingMovie}
          onAddMovie={handleAddMovie}
          onUpdateMovie={handleUpdateMovie}
          onCancelEdit={handleCancelEdit}
        />

        {/* Movies Grid */}
        <MovieList
          movies={filteredMovies}
          searchQuery={searchQuery}
          onEdit={handleEditMovie}
          onDelete={handleDeleteMovie}
        />
      </div>
    </div>
  );
}

export default App;