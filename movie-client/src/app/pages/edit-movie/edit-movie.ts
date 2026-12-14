import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-edit-movie',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './edit-movie.html',
  styleUrl: './edit-movie.css'
})
export class EditMovie implements OnInit {
  movieId!: number;
  movieData = {
    title: '',
    year: new Date().getFullYear(),
    price: 0,
    genreId: 1
  };

  genresList = [
    { id: 1, name: 'Боевик' },
    { id: 2, name: 'Драма' },
    { id: 3, name: 'Комедия' },
    { id: 4, name: 'Фантастика' },
    { id: 5, name: 'Ужасы' }
  ];

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    if (!this.authService.getCurrentUser()) {
      this.router.navigate(['/login']);
      return;
    }

    this.movieId = Number(this.route.snapshot.paramMap.get('id'));

    this.movieService.getMovieById(this.movieId).subscribe({
      next: (movie) => {
        this.movieData = {
          title: movie.title,
          year: movie.year,
          price: movie.price,
          genreId: movie.genreId
        };
      },
      error: (err) => {
        console.error('Ошибка загрузки фильма:', err);
        alert('Фильм не найден');
        this.router.navigate(['/']);
      }
    });
  }

  onSubmit() {
    this.movieService.updateMovie(this.movieId, this.movieData).subscribe({
      next: () => {
        alert('Фильм успешно обновлён!');
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Ошибка при обновлении:', err);
        alert('Не удалось обновить фильм.');
      }
    });
  }
}
