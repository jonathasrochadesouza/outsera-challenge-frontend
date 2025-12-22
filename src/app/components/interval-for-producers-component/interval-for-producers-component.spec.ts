import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IntervalForProducersComponent } from './interval-for-producers-component';
import { IntervalForProducersService } from '../../services/interval-for-producers-service';
import { of } from 'rxjs';

describe('IntervalForProducersComponent', () => {
  let component: IntervalForProducersComponent;
  let fixture: ComponentFixture<IntervalForProducersComponent>;

  const mockService = {
    getIntervalForProducers: () => of({ min: [], max: [] })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntervalForProducersComponent],
      providers: [
        { provide: IntervalForProducersService, useValue: mockService }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IntervalForProducersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
