import { Injectable } from '@angular/core';
import {AuthResponse} from "./auth.service";

@Injectable({
  providedIn: 'root'
})
export class UserStorageService {

  constructor() { }

  static getToken(): string | null {
    return localStorage.getItem('token');
  }

  public storeAuthData(response: AuthResponse): void {
    localStorage.setItem('token', response.token);
    localStorage.setItem('currentUser', response.role);
    localStorage.setItem('userId', String(response.id));
  }

  static getUser():any{
    return localStorage.getItem('currentUser');
  }

  static getUserRole():any{
    return this.getUser() != null ? this.getUser() : '';
  }

  static getUserId():any{
    return localStorage.getItem('userId');
  }

  static isAdminLoggedIn(): boolean{
     if(this.getToken() == null)return false;
     const role = this.getUserRole();
     return role == 'ADMIN';
  }

  static isCustomerLoggedIn(): boolean{
    if(this.getToken() == null)return false;
    const role = this.getUserRole();
    return role === "CUSTOMER";
  }

  static logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
  }
}
