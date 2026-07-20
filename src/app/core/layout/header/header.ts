import { Component } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { PracticeComponent } from '../practice-component/practice-component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [ MatMenuModule, MatButtonModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {

   constructor(private dialog: MatDialog) {}


  openLogin()
  {
    //this.dialog.open(LoginComponent);
  }
  openRegister()
  {

  }
}
