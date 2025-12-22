import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { MovieList } from './pages/movie-list/movie-list';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'movies', component: MovieList }
];
