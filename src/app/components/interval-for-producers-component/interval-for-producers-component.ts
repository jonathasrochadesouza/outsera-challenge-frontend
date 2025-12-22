import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { IntervalForProducersService } from '../../services/interval-for-producers-service';
import { IntervalForProducersResponse } from '../../models/interval-for-producers';

@Component({
  selector: 'app-interval-for-producers-component',
  imports: [],
  templateUrl: './interval-for-producers-component.html',
  styleUrl: './interval-for-producers-component.css',
})
export class IntervalForProducersComponent implements OnInit {
  public intervals: IntervalForProducersResponse | undefined;

  constructor(
    private service: IntervalForProducersService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.service.getIntervalForProducers().subscribe((res) => {
      this.intervals = res;
      this.cdr.detectChanges();
    });
  }

}
