import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RegisterRequest } from '../../models/auth/register-request.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register-component',
  imports: [FormsModule],
  templateUrl: './register-component.html',
  styleUrl: './register-component.css',
})
export class RegisterComponent {

  private readonly authService = inject(AuthService);
  public email: string = '';
  public password: string = '';
  public username: string = '';
  public birthdate: Date = new Date();

  register()
  {
  const request: RegisterRequest = {
  firstName: this.username,
  lastName: this.username,
  email: this.email,
  password: this.password };

  this.authService.register(request).subscribe({
    next: response => {
      console.log('Zarejestrowano');
      console.log(response);
    },
    error: error => {
      console.error(error);
    }
  });
}
}
