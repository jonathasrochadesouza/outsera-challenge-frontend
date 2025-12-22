export interface Movie {
  id: number;
  year: number;
  title: string;
  studios: string[];
  producers: string[];
  winner: boolean;
}

export interface MoviePage {
  content: Movie[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
