import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudiosWinCountComponent } from './studios-win-count-component';
import { StudiosWinCountService } from '../../services/studios-win-count-service';
import { of } from 'rxjs';

describe('StudiosWinCountComponent', () => {
  let component: StudiosWinCountComponent;
  let fixture: ComponentFixture<StudiosWinCountComponent>;

  const mockService = {
    getStudiosWinCount: () => of({ studios: [] })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudiosWinCountComponent],
      providers: [
        { provide: StudiosWinCountService, useValue: mockService }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudiosWinCountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
