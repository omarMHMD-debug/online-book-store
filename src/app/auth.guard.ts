import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { jwtDecode } from 'jwt-decode';
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isLoggedIn()) {
    const token = localStorage.getItem('authToken');
    if (token) {
      const decodeToken = jwtDecode<any>(token);
      const currentTime = Math.floor(Date.now() / 1000);
      if (decodeToken.exp < currentTime) {
        localStorage.removeItem('authToken');
        router.navigate(['/login'], { queryParams: { sessionExpired: true } });
        return false;
      }
    }
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};
