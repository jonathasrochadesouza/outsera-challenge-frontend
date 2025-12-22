import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieList } from './movie-list';
import { MovieService } from '../../services/movie-service';
import { of } from 'rxjs';

describe('MovieList', () => {
  let component: MovieList;
  let fixture: ComponentFixture<MovieList>;

  const mockService = {
    getMovies: () => of({
      content: [],
      totalElements: 0,
      totalPages: 0,
      number: 0,
      size: 10
    })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieList],
      providers: [
        { provide: MovieService, useValue: mockService }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
