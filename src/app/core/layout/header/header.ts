import { Component } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { RouterLink } from '@angular/router';
import { LoginComponent } from '../login-component/login-component';
import { RegisterComponent } from '../register-component/register-component';
import { TranslationService } from '../../services/translate.service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  imports: [MatMenuModule, MatButtonModule, RouterLink, TranslatePipe],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  constructor(
    private dialog: MatDialog,
    private translationService: TranslationService,
  ) {}

  changeLanguage(lang: string) {
    this.translationService.changeLanguage(lang);
  }

  openLogin() {
    this.dialog.open(LoginComponent, {
      width: '400px',
    });
  }
  openRegister() {
    this.dialog.open(RegisterComponent, {
      width: '400px',
    });
  }
}
