import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-account-component',
  imports: [],
  templateUrl: './user-account-component.html',
  styleUrl: './user-account-component.css',
})
export class UserAccountComponent {
  auth = inject(AuthService);
  
}
