import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginData = { email: '', password: '' };
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) { }

  onSubmit() {
    const success = this.authService.login(this.loginData.email, this.loginData.password);
    if (success) {
      alert('Вход выполнен успешно!');
      this.router.navigate(['/']);
    } else {
      this.errorMessage = 'Неверный email или пароль';
    }
  }
}
