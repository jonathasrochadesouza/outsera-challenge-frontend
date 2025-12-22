import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WinnersByYearComponent } from './winners-by-year-component';
import { WinnersByYearService } from '../../services/winners-by-year-service';
import { of } from 'rxjs';

describe('WinnersByYearComponent', () => {
  let component: WinnersByYearComponent;
  let fixture: ComponentFixture<WinnersByYearComponent>;

  const mockService = {
    getWinnersByYear: () => of([])
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WinnersByYearComponent],
      providers: [
        { provide: WinnersByYearService, useValue: mockService }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WinnersByYearComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
