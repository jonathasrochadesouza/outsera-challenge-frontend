import { Injectable } from '@angular/core';
import { environment } from '../environment';
import { HttpClient } from '@angular/common/http';
import { MultipleWinnersResponse } from '../models/multiple-winners';

@Injectable({
  providedIn: 'root',
})
export class MultipleWinnersService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMultipleWinners() {
    return this.http.get<MultipleWinnersResponse>(`${this.apiUrl}/movies/yearsWithMultipleWinners`);
  }

}
