import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { MovieService } from '../../services/movie';
import { AuthService } from '../../services/auth';
import { Movie } from '../../movie.model';

@Component({
  selector: 'app-movie-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css'
})
export class MovieList implements OnInit {
  movies: Movie[] = [];
  genres: { [key: number]: string } = {};
  loading = true;
  searchTerm: string = '';

  constructor(
    private movieService: MovieService,
    public authService: AuthService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    forkJoin({
      movies: this.movieService.getMovies(),
      genres: this.movieService.getGenres()
    }).subscribe({
      next: (data) => {
        this.movies = data.movies;

        const russianGenres: { [key: number]: string } = {
          1: 'Боевик',
          2: 'Драма',
          3: 'Комедия',
          4: 'Фантастика',
          5: 'Ужасы'
        };

        data.genres.forEach(g => {
          this.genres[g.id] = russianGenres[g.id] || g.name;
        });

        for (let i = 1; i <= 5; i++) {
          if (!this.genres[i]) {
            this.genres[i] = russianGenres[i];
          }
        }

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Ошибка:', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  get filteredMovies(): Movie[] {
    if (!this.searchTerm) {
      return this.movies;
    }
    return this.movies.filter(movie =>
      movie.title.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}
