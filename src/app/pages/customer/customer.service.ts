import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {UserStorageService} from "../security/user-storage.service";

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  private apiUrl = 'http://localhost:8085/api/customer';

  constructor(private http: HttpClient) { }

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

  addToCart(productId: number):Observable<any>{
    const addProductInCartDto = {
      userId : Number(UserStorageService.getUserId()),
      productId: productId
    }
    return this.http.post<any>(this.apiUrl + '/cart', addProductInCartDto, {
      headers: this.createAuthorizationHeader(),
    });
  }

  private createAuthorizationHeader(): HttpHeaders{
    return new HttpHeaders().set(
      'Authorization', 'Bearer ' + UserStorageService.getToken()
    )
  }
}
