import { Component, ChangeDetectorRef } from '@angular/core';

import { WinnersByYearService } from '../../services/winners-by-year-service';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-winners-by-year-component',
  imports: [],
  templateUrl: './winners-by-year-component.html',
  styleUrl: './winners-by-year-component.css',
})
export class WinnersByYearComponent {
  public movies: Movie[] | undefined;

  constructor(
    private service: WinnersByYearService,
    private cdr: ChangeDetectorRef,
  ) {}

  buscar(year: number): void {
    this.service.getWinnersByYear(year).subscribe((res) => {
      this.movies = res;
      this.cdr.detectChanges();
    });
  }

}
