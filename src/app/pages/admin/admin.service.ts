import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Observable} from "rxjs";
import {UserStorageService} from "../security/user-storage.service";

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:8085/api/admin';

  constructor(private http: HttpClient) { }

  addCategory(categoryDto:any):Observable<any>{
    return this.http.post<any>(this.apiUrl + '/category', categoryDto, {
      headers: this.createAuthorizationHeader(),
    });
  }
  getAllCategories():Observable<any>{
    return this.http.get<any>(this.apiUrl + '/category', {
      headers: this.createAuthorizationHeader(),
    });
  }

  addProduct(productDto:any):Observable<any>{
    return this.http.post<any>(this.apiUrl + '/product', productDto, {
      headers: this.createAuthorizationHeader(),
    });
  }

  getAllProducts():Observable<any>{
    return this.http.get<any>(this.apiUrl + '/product', {
      headers: this.createAuthorizationHeader(),
    });
  }

  filterProducts(searchText: any): Observable<any>{
    return this.http.get<any>(this.apiUrl + `/product/filter/${searchText}`, {
      headers: this.createAuthorizationHeader(),
    });
  }

  getProduct(id: number): Observable<any> {
    return this.http.get<any>(this.apiUrl + `/product/${id}`, {
      headers: this.createAuthorizationHeader(),
    });
  }

  deleteProduct(id: number): Observable<any>{
    return this.http.delete<any>(this.apiUrl + `/product/${id}`, {
      headers: this.createAuthorizationHeader(),
    });
  }

  private createAuthorizationHeader(): HttpHeaders{
     return new HttpHeaders().set(
       'Authorization', 'Bearer ' + UserStorageService.getToken()
     )
  }
}
