export interface Movie {
  id: number;
  year: number;
  title: string;
  studios: string[];
  producers: string[];
  winner: boolean;
}

export interface MoviePageable {
  content: Movie[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
