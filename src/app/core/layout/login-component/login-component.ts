import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-component',
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {

  public email: string = '';
  public password: string = '';
//ng g c core/layout/register-component
  login() {
  console.log('Email:', this.email);
  }
}

