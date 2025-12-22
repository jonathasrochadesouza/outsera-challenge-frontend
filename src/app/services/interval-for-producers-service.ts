import { Injectable } from '@angular/core';
import { environment } from '../environment';
import { HttpClient } from '@angular/common/http';
import { IntervalForProducersResponse } from '../models/interval-for-producers';

@Injectable({
  providedIn: 'root',
})
export class IntervalForProducersService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getIntervalForProducers() {
    return this.http.get<IntervalForProducersResponse>(`${this.apiUrl}/movies/maxMinWinIntervalForProducers`);
  }

}
