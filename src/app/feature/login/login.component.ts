import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '@core/services/auth.service';

/**
 * Pantalla de inicio de sesión (RF-INF-16): usuarios, roles y autenticación.
 */
@Component({
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSnackBarModule,
  ],
  selector: 'ai-login',
  template: `
    <div class="login-container">
      <mat-card class="login-card">
        <mat-card-header>
          <div class="logo">
            <mat-icon>precision_manufacturing</mat-icon>
            <h1>aiQuip</h1>
          </div>
          <p>Gestión de equipos · Inventario, explotación, mantenimiento y balance</p>
        </mat-card-header>
        <mat-card-content>
          <form (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Usuario</mat-label>
              <input matInput [(ngModel)]="username" name="username" required autocomplete="username" />
              <mat-icon matPrefix>person</mat-icon>
            </mat-form-field>
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Contraseña</mat-label>
              <input matInput [type]="hidePassword ? 'password' : 'text'" [(ngModel)]="password" name="password" required autocomplete="current-password" />
              <mat-icon matPrefix>lock</mat-icon>
              <button mat-icon-button matSuffix type="button" (click)="hidePassword = !hidePassword" aria-label="Mostrar contraseña">
                <mat-icon>{{ hidePassword ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
            </mat-form-field>
            <button mat-raised-button color="primary" class="full-width" type="submit" [disabled]="loading || !username || !password">
              {{ loading ? 'Iniciando sesión…' : 'Iniciar sesión' }}
            </button>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [
    `
      .login-container {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #1e3a5f 0%, #2c5282 100%);
      }
      .login-card {
        width: 380px;
        padding: 32px 28px;
        border-radius: 12px;
      }
      .logo {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        justify-content: center;
      }
      .logo h1 {
        margin: 0;
        font-size: 28px;
      }
      mat-card-header p {
        text-align: center;
        color: #666;
        font-size: 12px;
        margin-top: 8px;
      }
      .full-width {
        width: 100%;
      }
      form mat-form-field {
        margin-bottom: 8px;
      }
      button[mat-raised-button] {
        margin-top: 12px;
        height: 44px;
      }
    `,
  ],
})
export class LoginComponent {
  username = '';
  password = '';
  hidePassword = true;
  loading = false;

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
    private readonly snackBar: MatSnackBar,
  ) {}

  onSubmit(): void {
    if (this.loading) return;
    this.loading = true;
    this.authService.login(this.username, this.password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading = false;
        const message = err?.message?.includes('Credenciales')
          ? err.message
          : 'Usuario o contraseña incorrectos';
        this.snackBar.open(message, 'Cerrar', { duration: 4000 });
      },
    });
  }
}
