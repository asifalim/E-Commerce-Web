import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";
import {tap} from 'rxjs/operators'
import {HttpClient, HttpHeaders} from "@angular/common/http";
export interface AuthResponse {
  token: string;
  email: string;
  message?: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: string;
}

export interface LoginData {
  email: string;
  password: string;
}
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8085/api/auth';
  private currentUserSubject!: BehaviorSubject<string | null>;
  public currentUser!: Observable<string | null>;


  constructor(private http: HttpClient) {
    this.initializeAuth()
  }

  private initializeAuth(): void {
    try {
      const storedUser = localStorage.getItem('currentUser');
      const user = storedUser ? JSON.parse(storedUser) : null;
      this.currentUserSubject = new BehaviorSubject<string | null>(user);
      this.currentUser = this.currentUserSubject.asObservable();
    } catch (error) {
      console.error('Error initializing auth:', error);
      this.currentUserSubject = new BehaviorSubject<string | null>(null);
      this.currentUser = this.currentUserSubject.asObservable();
    }
  }

  public get currentUserValue(): string | null {
    return this.currentUserSubject.value;
  }

  register(data: RegisterData): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data).pipe(
      tap(response => {
        if (response.token) {
          this.storeAuthData(response);
        }
      })
    );
  }

  login(data: LoginData): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, data).pipe(
      tap(response => {
        if (response.token) {
          this.storeAuthData(response);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  private storeAuthData(response: AuthResponse): void {
    localStorage.setItem('token', response.token);
    localStorage.setItem('currentUser', JSON.stringify(response.email));
    this.currentUserSubject.next(response.email);
  }
}
