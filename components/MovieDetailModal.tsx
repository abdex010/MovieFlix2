import React, { useEffect, useState, useCallback } from 'react';
import { Movie } from '../types';

interface MovieDetailModalProps {
  movie: Movie;
  onClose: () => void;
}

const MovieDetailModal: React.FC<MovieDetailModalProps> = ({ movie, onClose }) => {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    // Wait for animation to finish before calling parent onClose
    const timer = setTimeout(() => {
      onClose();
    }, 300); // This duration must match the CSS animation duration
    return () => clearTimeout(timer);
  }, [onClose]);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [handleClose]);

  const playTrailer = () => {
    console.log(`Playing trailer for ${movie.title}`);
    // Placeholder for actual trailer playback logic
  };

  return (
    <div
      className={`fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 ${isClosing ? 'animate-fade-out' : 'animate-fade-in'}`}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="movie-title"
    >
      <div
        className="bg-[#18212a] rounded-lg shadow-xl w-11/12 max-w-4xl max-h-[90vh] overflow-y-auto relative text-white no-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white z-20"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative">
            <img src={movie.backdropUrl} alt={`Backdrop for ${movie.title}`} className="w-full h-auto max-h-96 object-cover object-top rounded-t-lg" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#18212a] to-transparent"></div>
            <h2 id="movie-title" className="absolute bottom-4 left-4 md:left-8 text-3xl md:text-5xl font-bold">{movie.title}</h2>
        </div>

        <div className="p-4 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                    <div className="flex items-center space-x-4 mb-4 text-gray-400">
                        <span>{movie.year}</span>
                        <span className="border border-gray-500 px-2 rounded">{movie.rating}</span>
                        {movie.duration && <span>{movie.duration}</span>}
                    </div>
                    <p className="text-gray-300 leading-relaxed">{movie.description}</p>
                </div>
                <div>
                    <p className="mb-2"><span className="text-gray-500">Cast: </span>{movie.cast.join(', ')}</p>
                    <p className="mb-2"><span className="text-gray-500">Director: </span>{movie.director}</p>
                    <p><span className="text-gray-500">Genres: </span>{movie.genres.join(', ')}</p>
                </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href={movie.primeVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-white text-black font-bold py-3 px-8 rounded hover:bg-gray-300 transition-colors duration-200 flex items-center justify-center text-lg ${!movie.primeVideoUrl ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onClick={(e) => !movie.primeVideoUrl && e.preventDefault()}
                  aria-disabled={!movie.primeVideoUrl}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                    Play
                </a>
                <button
                  onClick={playTrailer}
                  className="bg-gray-700/50 text-white font-bold py-3 px-8 rounded hover:bg-gray-600/70 transition-colors duration-200 flex items-center justify-center text-lg"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Watch Trailer
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailModal;