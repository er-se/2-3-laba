import { Routes } from '@angular/router';
import { MovieList } from './pages/movie-list/movie-list';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { AddMovie } from './pages/add-movie/add-movie';
import { EditMovie } from './pages/edit-movie/edit-movie';

export const routes: Routes = [
  { path: '', component: MovieList },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'add-movie', component: AddMovie },
  { path: 'edit-movie/:id', component: EditMovie },
  { path: '**', redirectTo: '' }
];
