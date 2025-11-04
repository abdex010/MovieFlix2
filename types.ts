export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  backdropUrl: string;
  logoUrl?: string;
  genres: string[];
  year: number;
  rating: string;
  duration?: string;
  director: string;
  cast: string[];
  primeVideoUrl?: string;
}

export interface MovieRowData {
  title: string;
  movies: Movie[];
}
