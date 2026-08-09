import { Inject, Injectable, computed,signal } from '@angular/core';
import { User } from '../models/user';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Environment } from '../../../environments/environments.development';
import { LoginRequest } from '../models/auth/login-request.model';
import { LoginResponse } from '../models/auth/login-response.model';
import { RegisterRequest } from '../models/auth/register-request.model';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly _token = signal<string | null>(localStorage.getItem('accessToken'));
  public readonly _user = signal<User | null>(null);

  readonly token = this._token.asReadonly();
  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => this._token() !== null)


    private readonly apiUrl = `${Environment.apiUrl}/auth`;
    constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: Object) {}

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/login`,
      request
    );
  }

  logout() {
    localStorage.removeItem('accessToken');
    this._token.set(null);
    this._user.set(null);
  }
    getToken(): string | null {
    return this._token();
  }
  setUser(user: User) {
    this._user.set(user);
  }
  setToken(token: string): void {
    localStorage.setItem('accessToken', token);
    this._token.set(token);
  }
  register(request: RegisterRequest): Observable<RegisterRequest> {
    return this.http.post<RegisterRequest>(`${this.apiUrl}/register`, request);
  }
  
  getStoredToken(): string | null {

  if (!isPlatformBrowser(this.platformId)) {
    return null;
  }

  return localStorage.getItem('accessToken');
}


}