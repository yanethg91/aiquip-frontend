/* eslint-disable max-len */
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '@core/services/auth.service';
import {
  ISecurityUserData,
  IRawJsonData,
} from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfer-downgrades-approve.interface';
import { map, take, catchError, of, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserDataService {
  private _userData!: ISecurityUserData;

  constructor(
    private httpClient: HttpClient,
    private readonly authService: AuthService,
  ) {}

  /**
   * Getter público que expone los datos del usuario cargados desde el JSON estático.
   */
  get userData(): ISecurityUserData {
    return this._userData;
  }

  /**
   * Carga los datos del usuario desde un archivo JSON local, los transforma al modelo deseado
   * y los guarda en la propiedad privada `_userData`.
   */
  loadUserData(): void {
    // RF-INF-16: si hay sesión activa (login JWT), usar el usuario autenticado;
    // en caso contrario se mantiene el usuario de prueba del JSON estático.
    const session = this.authService.getUser();
    if (session) {
      this._userData = {
        id: session.id,
        fullName: session.fullName ?? session.username,
        email: session.email ?? '',
        firstName: session.fullName?.split(' ')[0] ?? session.username,
        lastName: session.fullName?.split(' ').slice(1).join(' ') ?? '',
        password: '',
        active: true,
        userType: 'Usuario',
        legalPersonDetails: {
          id: session.legalPersonId ?? '',
          name: '',
        },
        roles: [{ name: session.role ?? 'OPERADOR' }],
      };
      return;
    }
    this.loadStaticJson()
      .pipe(
        map((raw) => this.transform(raw)),
        take(1),
        catchError((err) => {
          console.error('Error cargando datos de usuario:', err);
          return of(undefined);
        }),
      )
      .subscribe((userData) => {
        if (userData) this._userData = userData;
      });
  }

  /**
   * Realiza una petición HTTP para obtener el archivo JSON con los datos simulados del usuario.
   * Utiliza encabezados que evitan el uso de caché.
   */
  private loadStaticJson(): Observable<IRawJsonData> {
    return this.httpClient.get<IRawJsonData>('assets/json/data-test.json', {
      headers: new HttpHeaders({
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
      }),
    });
  }

  /**
   * Transforma los datos planos obtenidos del archivo JSON en la estructura `ISecurityUserData`,
   * compatible con el resto del sistema.
   */
  private transform(raw: IRawJsonData): ISecurityUserData {
    return {
      id: raw.id,
      fullName: raw.fullName,
      email: raw.email,
      firstName: raw.firstName,
      lastName: raw.lastName,
      password: raw.password,
      active: raw.active,
      userType: raw.userType,
      legalPersonDetails: {
        id: raw.legalPersonDetails.id,
        name: raw.legalPersonDetails.name,
      },
      roles: raw.roles.map((r) => ({ name: r.name })),
    };
  }
}
