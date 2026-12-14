import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-add-movie',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './add-movie.html',
  styleUrl: './add-movie.css'
})
export class AddMovie implements OnInit {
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
    private movieService: MovieService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    if (!this.authService.getCurrentUser()) {
      this.router.navigate(['/login']);
    }
  }

  onSubmit() {
    this.movieService.addMovie(this.movieData).subscribe({
      next: () => {
        alert('Фильм успешно добавлен!');
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Ошибка при добавлении:', err);
        alert('Не удалось добавить фильм.');
      }
    });
  }
}
