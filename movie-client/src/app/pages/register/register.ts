import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  registerData = { email: '', password: '' };
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) { }

  onSubmit() {
    const success = this.authService.register(this.registerData.email, this.registerData.password);
    if (success) {
      alert('Регистрация прошла успешно! Теперь вы можете войти.');
      this.router.navigate(['/login']);
    } else {
      this.errorMessage = 'Пользователь с таким email уже существует';
    }
  }
}
