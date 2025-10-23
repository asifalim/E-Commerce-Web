import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";
import {tap} from 'rxjs/operators'
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {UserStorageService} from "./user-storage.service";
export interface AuthResponse {
  id: number;
  token: string;
  email: string;
  message?: string;
  role: string;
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


  constructor(private http: HttpClient,
              private storageService: UserStorageService) {
  }

  public get currentUserValue(): string | null {
    return this.currentUserSubject.value;
  }

  register(data: RegisterData): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data).pipe(
      tap(response => {
        if (response.token) {
          this.storageService.storeAuthData(response);
        }
      })
    );
  }

  login(data: LoginData): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, data).pipe(
      tap(response => {
        if (response.token) {
          this.storageService.storeAuthData(response);
        }
      })
    );
  }

  isAuthenticated(): boolean {
    const token = UserStorageService.getToken();
    return !!token;
  }

  getAuthHeaders(): HttpHeaders {
    const token = UserStorageService.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

}
