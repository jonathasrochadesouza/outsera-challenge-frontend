import { TestBed } from '@angular/core/testing';

import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { WinnersByYearService } from './winners-by-year-service';
import { provideHttpClient } from '@angular/common/http';
import { environment } from '../environment';
import { Movie } from '../models/movie';

describe('WinnersByYearService', () => {
  let service: WinnersByYearService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        WinnersByYearService,
        provideHttpClient(),
        provideHttpClientTesting()
      ],
    });
    service = TestBed.inject(WinnersByYearService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call GET /movies/winnersByYear with year param', () => {
  const year = 2018;
  const mockResponse: Movie[] = [
    {
      id: 197,
      year: 2012,
      title: 'Spider Man',
      studios: ['Marvel Studios', 'Columbia Pictures', 'Sony Pictures'],
      producers: ['Kevin Feige', 'Amy Pascal'],
      winner: true,
    },
  ];

  service.getWinnersByYear(year).subscribe((res) => {
    expect(res).toEqual(mockResponse);
  });

  const req = httpMock.expectOne(
    `${environment.apiUrl}/movies/winnersByYear?year=${year}`
  );
  expect(req.request.method).toBe('GET');
  expect(req.request.params.get('year')).toBe(year.toString());

  req.flush(mockResponse);
});

});
