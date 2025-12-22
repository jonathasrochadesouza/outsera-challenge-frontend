import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MultipleWinnersComponent } from './multiple-winners-component';
import { MultipleWinnersService } from '../../services/multiple-winners-service';
import { of } from 'rxjs';

describe('MultipleWinnersComponent', () => {
  let component: MultipleWinnersComponent;
  let fixture: ComponentFixture<MultipleWinnersComponent>;

  const mockService = {
    getMultipleWinners: () => of({ years: [] })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MultipleWinnersComponent],
      providers: [
        { provide: MultipleWinnersService, useValue: mockService }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MultipleWinnersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
