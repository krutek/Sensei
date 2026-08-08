import { Component, inject, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-login-component',
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {

  private readonly authService = inject(AuthService);
  private dialogRef = inject(MatDialogRef<LoginComponent>);
  public email: string = '';
  public password: string = '';

  login() {

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (response) => {
        console.log('Zalogowano');
        console.log(response);
        this.dialogRef.close(true);
      },
      error: (error) => {
        console.error('Błąd logowania:', error);
      }
    });

 
  }
}

