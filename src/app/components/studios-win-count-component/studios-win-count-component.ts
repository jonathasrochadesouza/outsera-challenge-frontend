import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { StudiosWinCountService } from '../../services/studios-win-count-service';
import { Studios } from '../../models/studios';

@Component({
  selector: 'app-studios-win-count-component',
  imports: [],
  templateUrl: './studios-win-count-component.html',
  styleUrl: './studios-win-count-component.css',
})
export class StudiosWinCountComponent implements OnInit {
  public studios: Studios[] | undefined;

  constructor(
    private service: StudiosWinCountService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.service.getStudiosWinCount().subscribe((res) => {
      this.studios = res.studios.slice(0, 3);
      this.cdr.detectChanges();
    });
  }

}
