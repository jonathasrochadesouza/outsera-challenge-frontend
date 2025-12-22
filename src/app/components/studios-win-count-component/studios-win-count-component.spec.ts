import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudiosWinCountComponent } from './studios-win-count-component';

describe('StudiosWinCountComponent', () => {
  let component: StudiosWinCountComponent;
  let fixture: ComponentFixture<StudiosWinCountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudiosWinCountComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudiosWinCountComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
