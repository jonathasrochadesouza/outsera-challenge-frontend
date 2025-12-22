import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environment';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root',
})
export class WinnersByYearService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getWinnersByYear(year: number) {
    return this.http.get<Movie[]>(`${this.apiUrl}/movies/winnersByYear`, {
      params: { year: year.toString() },
    });
  }

}
