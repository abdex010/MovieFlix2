import { Movie, MovieRowData } from './types';

const allMovies: Movie[] = [
  {
    id: 'oppenheimer',
    title: 'Oppenheimer',
    description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    logoUrl: 'https://image.tmdb.org/t/p/original/v5ZNkFk0o2n2i5n2qa6oCQr2dGx.png',
    genres: ['Drama', 'History'],
    year: 2023,
    rating: 'R',
    duration: '3h 0m',
    director: 'Christopher Nolan',
    cast: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon'],
    primeVideoUrl: 'https://t.co/PZY5XVRfVX',
  },
  {
    id: 'spider-man-across-the-spider-verse',
    title: 'Spider-Man: Across the Spider-Verse',
    description: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/8Vt6mbfwloMoDmcgUSJEAPY2jT.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/original/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg',
    genres: ['Animation', 'Action', 'Adventure'],
    year: 2023,
    rating: 'PG',
    duration: '2h 20m',
    director: 'Joaquim Dos Santos',
    cast: ['Shameik Moore', 'Hailee Steinfeld', 'Brian Tyree Henry'],
    primeVideoUrl: 'https://t.co/PZY5XVRfVX',
  },
  {
    id: 'john-wick-chapter-4',
    title: 'John Wick: Chapter 4',
    description: 'John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/original/h8gHn0OzBoaefsYseUByqsmEDMY.jpg',
    genres: ['Action', 'Thriller', 'Crime'],
    year: 2023,
    rating: 'R',
    duration: '2h 49m',
    director: 'Chad Stahelski',
    cast: ['Keanu Reeves', 'Donnie Yen', 'Bill Skarsgård'],
    primeVideoUrl: 'https://t.co/PZY5XVRfVX',
  },
  {
    id: 'the-lord-of-the-rings',
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    description: 'A young hobbit, Frodo Baggins, after inheriting a mysterious ring from his uncle Bilbo, must leave his home in order to keep it from falling into the hands of its evil creator.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/original/pbrkL804c8yAv3zBZR4QPEafpAR.jpg',
    logoUrl: 'https://image.tmdb.org/t/p/original/p1i4M324FR2n2n7s4L1iA0WzYv6.png',
    genres: ['Adventure', 'Fantasy', 'Action'],
    year: 2001,
    rating: 'PG-13',
    duration: '2h 58m',
    director: 'Peter Jackson',
    cast: ['Elijah Wood', 'Ian McKellen', 'Orlando Bloom'],
    primeVideoUrl: 'https://t.co/PZY5XVRfVX',
  },
  {
    id: 'interstellar',
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/original/pbrkL804c8yAv3zBZR4QPEafpAR.jpg',
    logoUrl: 'https://image.tmdb.org/t/p/original/p1i4M324FR2n2n7s4L1iA0WzYv6.png',
    genres: ['Adventure', 'Drama', 'Science Fiction'],
    year: 2014,
    rating: 'PG-13',
    duration: '2h 49m',
    director: 'Christopher Nolan',
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
    primeVideoUrl: 'https://t.co/PZY5XVRfVX',
  }
];


export const heroMovies: Movie[] = allMovies.slice(0, 5);

function generateMovies(sourceMovies: Movie[], count: number, offset: number = 0): Movie[] {
  const movies: Movie[] = [];
  for (let i = 0; i < count; i++) {
    movies.push(sourceMovies[(i + offset) % sourceMovies.length]);
  }
  return movies;
}

export const movieRows: MovieRowData[] = [
  {
    title: 'Trending Now',
    movies: generateMovies(allMovies, 10, 0),
  },
  {
    title: 'New Releases',
    movies: generateMovies(allMovies, 10, 1),
  },
  {
    title: 'Sci-Fi Hits',
    movies: generateMovies(allMovies, 10, 2),
  },
  {
    title: 'Critically Acclaimed',
    movies: generateMovies(allMovies, 10, 3),
  },
];