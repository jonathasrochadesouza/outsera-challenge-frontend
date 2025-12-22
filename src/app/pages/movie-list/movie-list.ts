import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { MovieService } from '../../services/movie-service';
import { MoviePageable } from '../../models/movie';

@Component({
  selector: 'app-movie-list',
  imports: [],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit {
  public movies: MoviePageable | undefined;
  public currentPage: number = 0;
  public pageSize: number = 10;
  public filterYear: number | undefined = undefined;
  public filterWinner: string = 'ALL';

  constructor(
    private service: MovieService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  private loadMovies(): void {
    this.service.getMovies(
      this.currentPage,
      this.pageSize,
      this.filterYear,
      this.filterWinner
    ).subscribe((res) => {
      this.movies = res;
      this.cdr.detectChanges();
    });
  }

  findByYear(year: number): void {
    this.filterYear = year || undefined;
    this.currentPage = 0;
    this.loadMovies();
  }

  findByWinner(winner: string): void {
    this.filterWinner = winner;
    this.currentPage = 0;
    this.loadMovies();
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadMovies();
    }
  }

  nextPage(): void {
    if (this.movies && this.currentPage + 1 < this.movies.totalPages) {
      this.currentPage++;
      this.loadMovies();
    }
  }

}
