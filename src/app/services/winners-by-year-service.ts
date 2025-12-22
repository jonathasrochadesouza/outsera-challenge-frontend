import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Movie, MoviePage } from '../models/movie';
import { environment } from '../environment';

@Injectable({
  providedIn: 'root',
})
export class WinnersByYearService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getWinnersByYear(year: number) {
    return this.http.get<MoviePage>(`${this.apiUrl}/movies/winnersByYear`, {
      params: { year: year.toString() },
    });
  }

}
