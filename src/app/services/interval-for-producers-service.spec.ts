import { TestBed } from '@angular/core/testing';

import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { IntervalForProducersResponse } from '../models/interval-for-producers';
import { IntervalForProducersService } from './interval-for-producers-service';
import { provideHttpClient } from '@angular/common/http';
import { environment } from '../environment';

describe('IntervalForProducersService', () => {
  let service: IntervalForProducersService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        IntervalForProducersService,
        provideHttpClient(),
        provideHttpClientTesting()
      ],
    });
    service = TestBed.inject(IntervalForProducersService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call GET /movies/maxMinWinIntervalForProducers', () => {
    const mockResponse: IntervalForProducersResponse = {
      min: [{
        producer: "Joel Silver",
        interval: 1,
        previousWin: 1990,
        followingWin: 1991,
      }],
        max: [{
        producer: "Matthew Vaughn",
        interval: 13,
        previousWin: 2002,
        followingWin: 2015,
      }]
    };

    service.getIntervalForProducers().subscribe((res) => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/movies/maxMinWinIntervalForProducers`);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);
  });

});
