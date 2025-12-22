import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { MultipleWinnersService } from '../../services/multiple-winners-service';
import { MultipleWinnersResponse } from '../../models/multiple-winners';

@Component({
  selector: 'app-multiple-winners-component',
  imports: [],
  templateUrl: './multiple-winners-component.html',
  styleUrl: './multiple-winners-component.css',
})
export class MultipleWinnersComponent implements OnInit {
  public winners: MultipleWinnersResponse | undefined;

  constructor(
    private service: MultipleWinnersService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.service.getMultipleWinners().subscribe((res) => {
      this.winners = res;
      this.cdr.detectChanges();
    });
  }

}
