import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Movie, MoviePageable } from '../models/movie';
import { environment } from '../environment';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMovies(
    page: number,
    size: number,
    year?: number,
    winner?: string,
  ) {
    let params: Record<string, string> = {
      page: page.toString(),
      size: size.toString(),
    };

    if (year) {
      params['year'] = year.toString();
    }

    if (winner && winner !== 'ALL') {
      params['winner'] = winner === 'YES' ? 'true' : 'false';
    }

    return this.http.get<MoviePageable>(`${this.apiUrl}/movies`, { params });
  }

  getWinnersByYear(year: number) {
    return this.http.get<Movie[]>(`${this.apiUrl}/movies/winnersByYear`, {
      params: { year: year.toString() },
    });
  }

}
