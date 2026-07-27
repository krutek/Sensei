import { Component } from '@angular/core';
import { User } from '../../models/user';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register-component',
  imports: [FormsModule],
  templateUrl: './register-component.html',
  styleUrl: './register-component.css',
})
export class RegisterComponent {

  public email: string = '';
  public password: string = '';
  public username: string = '';
  public birthdate: Date = new Date();

  register()
  {
    const user: User = {
      username: this.username,
      email: this.email,
      password: this.password,
      birthdate: this.birthdate,
    };
  }



}
