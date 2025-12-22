import { TestBed } from '@angular/core/testing';

import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { MultipleWinnersResponse } from '../models/multiple-winners';
import { MultipleWinnersService } from './multiple-winners-service';
import { provideHttpClient } from '@angular/common/http';
import { environment } from '../environment';

describe('MultipleWinnersService', () => {
  let service: MultipleWinnersService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        MultipleWinnersService,
        provideHttpClient(),
        provideHttpClientTesting()
      ],
    });
    service = TestBed.inject(MultipleWinnersService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call GET /movies/yearsWithMultipleWinners', () => {
    const mockResponse: MultipleWinnersResponse = {
      years: [{
        winnerCount: 5,
        year: 2000,
      }]
  }

    service.getMultipleWinners().subscribe((res) => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/movies/yearsWithMultipleWinners`);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);
  });

});
