import React, { useState, useEffect, useCallback } from 'react';
import { Movie } from '../types';

interface HeroCarouselProps {
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({ movies, onMovieClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length);
  }, [movies.length]);

  useEffect(() => {
    const timer = setTimeout(nextSlide, 7000); // Change slide every 7 seconds
    return () => clearTimeout(timer);
  }, [currentIndex, nextSlide]);

  if (!movies || movies.length === 0) {
    return null;
  }

  const currentMovie = movies[currentIndex];

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full h-[50vh] md:h-[75vh] lg:h-[85vh] text-white overflow-hidden" role="region" aria-roledescription="carousel" aria-label="Featured movies">
      {movies.map((movie, index) => (
        <div
          key={movie.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
          style={{ backgroundImage: `url(${movie.backdropUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          aria-hidden={index !== currentIndex}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${movies.length}`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f171e] via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f171e] via-[#0f171e]/70 to-transparent"></div>
        </div>
      ))}
      
      <div className="absolute bottom-10 md:bottom-20 left-4 sm:left-8 md:left-12 lg:left-16 max-w-md md:max-w-lg lg:max-w-xl z-10">
        {/* The logo/title element has been removed as per the screenshot */}
        
        <div className="flex items-center space-x-4 mb-4 text-gray-300 text-sm md:text-base">
            <span>{currentMovie.year}</span>
            <span className="border border-gray-500 px-2 rounded text-xs">{currentMovie.rating}</span>
            {currentMovie.duration && <span>{currentMovie.duration}</span>}
        </div>

        <p className="hidden md:block text-gray-200 mb-6 drop-shadow-md text-base leading-relaxed">
          {currentMovie.description.substring(0, 150)}....
        </p>

        <div className="flex items-center space-x-3">
          <a
            href={currentMovie.primeVideoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`bg-white text-black font-bold py-2 px-5 rounded hover:bg-gray-300 transition-colors duration-200 flex items-center text-base md:text-lg ${!currentMovie.primeVideoUrl ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={(e) => !currentMovie.primeVideoUrl && e.preventDefault()}
            aria-disabled={!currentMovie.primeVideoUrl}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            Play
          </a>
          <button 
            onClick={() => onMovieClick(currentMovie)}
            className="bg-gray-700/50 text-white p-3 rounded-full hover:bg-gray-600/70 transition-colors duration-200"
            aria-label="More information"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01" /></svg>
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
        {movies.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-white scale-125' : 'bg-gray-500/70'}`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={currentIndex === index ? "true" : "false"}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;