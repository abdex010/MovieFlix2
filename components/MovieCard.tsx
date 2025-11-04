import React from 'react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onSelectMovie: (movie: Movie) => void;
  isOnWatchlist: boolean;
  onToggleWatchlist: (movieId: string) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onSelectMovie, isOnWatchlist, onToggleWatchlist }) => {
  const handleWatchlistClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent the modal from opening
    onToggleWatchlist(movie.id);
  };
  
  return (
    <div 
      className="flex-shrink-0 w-40 sm:w-48 md:w-56 group cursor-pointer relative transition-transform duration-300 hover:scale-105 hover:z-10"
      onClick={() => onSelectMovie(movie)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${movie.title}`}
    >
      <div className="overflow-hidden rounded-lg shadow-lg border-2 border-transparent group-hover:border-white transition-colors duration-300">
        <img 
          src={movie.posterUrl} 
          alt={movie.title} 
          className="w-full h-auto aspect-[2/3] object-cover" 
        />
      </div>
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button 
          onClick={handleWatchlistClick}
          className={`p-2 rounded-full ${isOnWatchlist ? 'bg-sky-500' : 'bg-black/60 hover:bg-black/80'}`}
          aria-label={isOnWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
        >
          {isOnWatchlist ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          )}
        </button>
      </div>
      <h3 className="text-white text-sm mt-2 truncate font-medium">{movie.title}</h3>
      <p className="text-gray-400 text-xs">{movie.year}</p>
    </div>
  );
};

export default MovieCard;