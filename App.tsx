import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import MovieRow from './components/MovieRow';
import Footer from './components/Footer';
import MovieDetailModal from './components/MovieDetailModal';
import { heroMovies, movieRows } from './constants';
import { Movie, MovieRowData } from './types';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [filteredMovieRows, setFilteredMovieRows] = useState<MovieRowData[]>(movieRows);
  const [watchlist, setWatchlist] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredMovieRows(movieRows);
      return;
    }

    const lowercasedQuery = searchQuery.toLowerCase();
    const filteredRows = movieRows
      .map(row => {
        const filteredMovies = row.movies.filter(movie =>
          movie.title.toLowerCase().includes(lowercasedQuery)
        );
        return { ...row, movies: filteredMovies };
      })
      .filter(row => row.movies.length > 0);

    setFilteredMovieRows(filteredRows);
  }, [searchQuery]);
  
  const handleToggleWatchlist = (movieId: string) => {
    setWatchlist(prevWatchlist => {
      const newWatchlist = new Set(prevWatchlist);
      if (newWatchlist.has(movieId)) {
        newWatchlist.delete(movieId);
      } else {
        newWatchlist.add(movieId);
      }
      return newWatchlist;
    });
  };

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };
  
  return (
    <div className="bg-[#0f171e] min-h-screen font-sans">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main>
        {searchQuery.trim() === '' ? (
          <HeroCarousel movies={heroMovies} onMovieClick={handleSelectMovie} />
        ) : (
          <div className="h-20"></div> // Spacer when hero is hidden during search
        )}

        <div className="py-8">
            {filteredMovieRows.length > 0 ? (
                filteredMovieRows.map(row => (
                    <MovieRow 
                      key={row.title} 
                      rowData={row} 
                      onSelectMovie={handleSelectMovie}
                      watchlist={watchlist}
                      onToggleWatchlist={handleToggleWatchlist}
                    />
                ))
            ) : (
                <div className="text-center text-gray-400 text-2xl mt-16">
                    No results found for "{searchQuery}"
                </div>
            )}
        </div>
      </main>

      <Footer />

      {selectedMovie && (
        <MovieDetailModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default App;
