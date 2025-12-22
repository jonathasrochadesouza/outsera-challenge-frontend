import { TestBed } from '@angular/core/testing';

import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { MovieService } from './movie-service';
import { environment } from '../environment';
import { MoviePageable } from '../models/movie';

describe('MovieService', () => {
  let service: MovieService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        MovieService,
        provideHttpClient(),
        provideHttpClientTesting()
      ],
    });
    service = TestBed.inject(MovieService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call GET /movies', () => {
    const mockResponse: MoviePageable = {
      content: [],
      totalElements: 101,
      totalPages: 11,
      number: 0,
      size: 10,
    };

    service.getMovies(0, 10).subscribe((res) => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/movies?page=0&size=10`);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);
  });

});
