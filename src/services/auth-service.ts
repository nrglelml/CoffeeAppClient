import { HttpClient } from '@angular/common/http';
import { inject,Injectable } from '@angular/core';
import { UserLogin } from '../models/user-login';
import { LoginResponse } from '../models/login-response';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { ChangePasswordModel } from '../models/change-password';

const NAME_CLAIM = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name';
const ROLE_CLAIM = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';

interface TokenPayload extends JwtPayload {
  [NAME_CLAIM]?: string;
  [ROLE_CLAIM]?: string | string[];
}

@Injectable({ providedIn: 'root' })
export class AuthService {
private http = inject(HttpClient);
private router = inject(Router);


 baseUrl = "https://localhost:7000/api/auth/"


login(model:UserLogin){
 return this.http
      .post<LoginResponse>(this.baseUrl + 'login', model)
      .pipe(tap((response) => localStorage.setItem('token', response.token)));
}

  logout() {
    localStorage.removeItem('token');
    return this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }


  isLoggedIn(): boolean {
    const payload = this.getPayload();
    return !!payload?.exp && payload.exp * 1000 > Date.now();
  }
  isAdmin(): boolean {
    const roles = this.getPayload()?.[ROLE_CLAIM] ?? [];
    return this.isLoggedIn() && [roles].flat().includes('Admin');
  }

  getUserName(): string {
    return this.getPayload()?.[NAME_CLAIM] ?? '';
  }

  changePassword(model: ChangePasswordModel) {
  return this.http.put(this.baseUrl + 'change-password', model);
}

 private getPayload(): TokenPayload | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      return jwtDecode<TokenPayload>(token);
    } catch {
      return null; // bozuk token
    }
  }

}
