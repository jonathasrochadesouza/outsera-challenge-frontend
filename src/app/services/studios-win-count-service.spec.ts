import { TestBed } from '@angular/core/testing';

import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { StudiosWinCountService } from './studios-win-count-service';
import { provideHttpClient } from '@angular/common/http';
import { StudiosResponse } from '../models/studios';
import { environment } from '../environment';

describe('StudiosWinCountService', () => {
  let service: StudiosWinCountService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        StudiosWinCountService,
        provideHttpClient(),
        provideHttpClientTesting()
      ],
    });
    service = TestBed.inject(StudiosWinCountService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call GET /movies/yearsWithMultipleWinners', () => {
    const mockResponse: StudiosResponse = {
      studios: [{
        name: 'Studio A',
        winCount: 3,
      }]
    };

    service.getStudiosWinCount().subscribe((res) => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/movies/studiosWithWinCount`);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);
  });

});
