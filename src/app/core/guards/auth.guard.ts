import { Injectable } from '@angular/core';
import { CanActivate, CanActivateChild, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Guard de autenticación (RF-INF-16): protege las rutas del módulo base
 * redirigiendo al login si no hay sesión activa.
 * Implementa CanActivate y CanActivateChild: el router usa el guard en
 * `canActivate` (dashboard) y en `canActivateChild` (rutas hijas del módulo base).
 */
@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate, CanActivateChild {
  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  canActivate(): boolean {
    return this.check();
  }

  canActivateChild(): boolean {
    return this.check();
  }

  private check(): boolean {
    if (this.authService.isLoggedIn()) {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}
