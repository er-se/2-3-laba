import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { MovieService } from '../../services/movie';
import { AuthService } from '../../services/auth';
import { Movie } from '../../movie.model';

type SortField = 'title' | 'year' | 'price' | 'genre';
type ViewMode = 'cards' | 'table';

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

  viewMode: ViewMode = 'cards';
  sortField: SortField = 'title';
  sortDirection: 'asc' | 'desc' = 'asc';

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
    let result = this.movies;

    if (this.searchTerm) {
      result = result.filter(movie =>
        movie.title.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    const field = this.sortField;
    const dir = this.sortDirection === 'asc' ? 1 : -1;

    return [...result].sort((a, b) => {
      let valA: any;
      let valB: any;

      if (field === 'title') {
        valA = a.title.toLowerCase();
        valB = b.title.toLowerCase();
      } else if (field === 'year') {
        valA = a.year;
        valB = b.year;
      } else if (field === 'price') {
        valA = a.price;
        valB = b.price;
      } else {
        valA = (this.genres[a.genreId] || '').toLowerCase();
        valB = (this.genres[b.genreId] || '').toLowerCase();
      }

      if (valA < valB) return -1 * dir;
      if (valA > valB) return 1 * dir;
      return 0;
    });
  }

  sortBy(field: SortField): void {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'asc';
    }
  }

  getSortIcon(field: SortField): string {
    if (this.sortField !== field) return '↕';
    return this.sortDirection === 'asc' ? '↑' : '↓';
  }

  setViewMode(mode: ViewMode): void {
    this.viewMode = mode;
  }
}
