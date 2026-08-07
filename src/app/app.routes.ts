import { Routes } from '@angular/router';
import { PracticeComponent } from './core/layout/practice-component/practice-component';
import { PracticeComponentDetail } from './core/layout/practice-component-detail/practice-component-detail';
import { LoginComponent } from './core/layout/login-component/login-component';
import { UserAccountComponent } from './core/layout/user-account-component/user-account-component';
import { authGuard } from './core/guards/auth.guard';
import { FlashcardComponent } from './core/layout/flashcard-component/flashcard-component';  


export const routes: Routes = [
  {
    path: '',
    component: PracticeComponent
  },
  {
    path: 'practice/:id',
    component: PracticeComponentDetail
  }, 
  {
    path: 'flashcards',
    component: FlashcardComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
  path: 'user-account',
  component: UserAccountComponent,
  canActivate: [authGuard],
  data: {
     width: '400px'
  }
  },
  {
  path: 'user-account/:id',
  component: UserAccountComponent,
  canActivate: [authGuard]
  }
];
