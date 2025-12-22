import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntervalForProducersComponent } from './interval-for-producers-component';

describe('IntervalForProducersComponent', () => {
  let component: IntervalForProducersComponent;
  let fixture: ComponentFixture<IntervalForProducersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntervalForProducersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IntervalForProducersComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
