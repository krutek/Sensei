import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../layout/login-component/login-component';

export const authGuard: CanActivateFn = (route) => {

  const auth = inject(AuthService);
  const dialog = inject(MatDialog);

  if (auth.isLoggedIn()) {
    return true;
  }

   dialog.open(LoginComponent, {
    width: route.data['loginDialogWidth'] ?? '450px'
  });

  return false;
};