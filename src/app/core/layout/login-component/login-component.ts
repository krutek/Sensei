import { Component, inject, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { MatDialogRef } from '@angular/material/dialog';
import { UserService } from '../../services/user.service';
import { LoginRequest } from '../../models/auth/login-request.model';
import { tap, switchMap } from 'rxjs/operators';  

@Component({
  selector: 'app-login-component',
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {

  private readonly authService = inject(AuthService);
  private readonly userService = inject(UserService);
  private dialogRef = inject(MatDialogRef<LoginComponent>);
  public email: string = '';
  public password: string = '';

  login() {
  const request: LoginRequest = {
    email: this.email,
    password: this.password
  };

  this.authService.login(request)
    .pipe(
      tap(response => {
        this.authService.setToken(response.accessToken);
        console.log('Token ustawiony:', response.accessToken);
      }),
      switchMap(() => this.userService.getCurrentUser())
    )
    .subscribe({
      next: user => {

        this.authService.setUser(user);

        console.log('Zalogowano');
        console.log(user);

        this.dialogRef.close(true);
      },

      error: error => {
        console.error(error);
      }
    });
  }

} 


