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
//ng g c core/layout/register-component
  login() {

    this.authService.logout();
    //const fakeToken = 'test-token';
    //this.authService.login(fakeToken, { email: this.email } as any);
    //console.log('Zalogowano');
    //this.dialogRef.close(true);
 
  }
}

