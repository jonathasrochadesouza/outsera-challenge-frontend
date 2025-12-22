import { HttpClient } from '@angular/common/http';
import { StudiosResponse } from '../models/studios';
import { environment } from '../environment';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StudiosWinCountService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getStudiosWinCount() {
    return this.http.get<StudiosResponse>(`${this.apiUrl}/movies/studiosWithWinCount`);
  }

}
