import { Routes } from '@angular/router';
import { PracticeComponent } from './core/layout/practice-component/practice-component';
import { PracticeComponentDetail } from './core/layout/practice-component-detail/practice-component-detail';
import { LoginComponent } from './core/layout/login-component/login-component';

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
    path: 'login',
    component: LoginComponent
  }
];
