import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'ai-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  accessCount = 0;
  userFullName = 'Usuario aiQuip';
  dynamicUrl?: string;
  username = 'usuario';
  menu = [
    {
      title: 'Ver perfil',
      key: 'profile',
      icon: 'person_outline',
      pack: 'eva',
    },
    {
      title: 'Cambiar contraseña',
      key: 'security',
      icon: 'lock_outline',
      pack: 'eva',
    },
    {
      title: 'Cerrar sesión',
      key: 'logout',
      icon: 'logout_outline',
      pack: 'eva',
    },
  ];

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (user) {
      this.userFullName = user.fullName ?? user.username;
      this.username = user.username;
    }
  }

  /**
   * Execute the menu action
   *
   * @param key 'profile' | 'security' | 'logout'
   */
  menuAction(key: string): void {
    switch (key) {
      case 'profile':
      case 'security':
        this.router.navigate(['/dashboard']);
        break;
      case 'logout':
        this.authService.logout();
        this.router.navigate(['/login']);
        break;
    }
  }
}
