import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { gql } from 'apollo-angular';
import { Observable, map, take } from 'rxjs';

/**
 * Servicio de autenticación (RF-INF-16): login JWT contra el backend aiQuip.
 * El token se guarda en localStorage y el auth link del graphql.module lo
 * adjunta a cada operación GraphQL.
 */
export interface ILoginResult {
  token: string;
  user: {
    id: string;
    username: string;
    email?: string;
    fullName?: string;
    role: string;
    legalPersonId?: string;
  };
}

const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        username
        email
        fullName
        role
        legalPersonId
      }
    }
  }
`;

const TOKEN_KEY = 'aiquip_token';
const USER_KEY = 'aiquip_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private apollo: Apollo) {}

  login(username: string, password: string): Observable<ILoginResult> {
    return this.apollo
      .mutate<{ login: ILoginResult }>({
        mutation: LOGIN,
        variables: { input: { username, password } },
      })
      .pipe(
        take(1),
        map((res) => {
          const result = res.data?.login;
          if (!result?.token) {
            throw new Error('Credenciales inválidas');
          }
          this.setSession(result);
          return result;
        }),
      );
  }

  setSession(result: ILoginResult): void {
    localStorage.setItem(TOKEN_KEY, result.token);
    localStorage.setItem(USER_KEY, JSON.stringify(result.user));
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  getUser(): ILoginResult['user'] | null {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}
