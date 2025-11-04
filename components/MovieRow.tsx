import React, { useRef } from 'react';
import { Movie, MovieRowData } from '../types';
import MovieCard from './MovieCard';

interface MovieRowProps {
  rowData: MovieRowData;
  onSelectMovie: (movie: Movie) => void;
  watchlist: Set<string>;
  onToggleWatchlist: (movieId: string) => void;
}

const ChevronLeftIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);

const ChevronRightIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
);


const MovieRow: React.FC<MovieRowProps> = ({ rowData, onSelectMovie, watchlist, onToggleWatchlist }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const { scrollLeft, clientWidth } = scrollContainerRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8;
            scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };


  return (
    <div className="mb-8 group">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-4 px-4 sm:px-8 md:px-12 lg:px-16">{rowData.title}</h2>
      <div className="relative">
        <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/80 p-2 rounded-r-md text-white opacity-0 group-hover:opacity-100 transition-all duration-300 focus:opacity-100"
            aria-label="Scroll left"
        >
            <ChevronLeftIcon />
        </button>

        <div ref={scrollContainerRef} className="flex space-x-4 overflow-x-auto pb-4 px-4 sm:px-8 md:px-12 lg:px-16 no-scrollbar">
          {rowData.movies.map((movie) => (
            <MovieCard 
              key={`${rowData.title}-${movie.id}`} 
              movie={movie} 
              onSelectMovie={onSelectMovie}
              isOnWatchlist={watchlist.has(movie.id)}
              onToggleWatchlist={onToggleWatchlist}
            />
          ))}
        </div>

        <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/80 p-2 rounded-l-md text-white opacity-0 group-hover:opacity-100 transition-all duration-300 focus:opacity-100"
            aria-label="Scroll right"
        >
            <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
