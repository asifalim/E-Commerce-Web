import {Component, OnInit} from '@angular/core';
import {CustomerService} from "../customer.service";
import {DecimalPipe, NgForOf} from "@angular/common";
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatCard} from "@angular/material/card";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatIcon} from "@angular/material/icon";
import {MatInput} from "@angular/material/input";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatSnackBar} from "@angular/material/snack-bar";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    DecimalPipe,
    MatButton,
    MatCard,
    MatFormField,
    MatIcon,
    MatIconButton,
    MatInput,
    MatLabel,
    NgForOf,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit{

  filteredProducts: any = [];
  searchText = '';

  constructor(private customerService: CustomerService,
              private snackBar: MatSnackBar) {
  }

    ngOnInit(): void {
      console.log('customer dashboard initialized');
      this.getAllProducts();
    }

  getAllProducts(){
    this.customerService.getAllProducts().subscribe(res => {
      if(res){
        res.forEach((element: { imgUrl: string; byteImg: string; }) => {
          element.imgUrl = 'data:image/jpeg;base64,' + element.byteImg;
          this.filteredProducts.push(element);
        })
      }
    })
  }

  onSearch(){
    this.filteredProducts = [];
    this.customerService.filterProducts(this.searchText).subscribe(res => {
      if(res){
        res.forEach((element: { imgUrl: string; byteImg: string; }) => {
          element.imgUrl = 'data:image/jpeg;base64,' + element.byteImg;
          this.filteredProducts.push(element);
        })
      }
    })
  }

  addToCart(id: number){
      this.customerService.addToCart(id).subscribe(res => {
        if(res.body){
          this.snackBar.open("Product added to cart successfully", 'close', {
            duration: 2000
          });
        }
      })
  }
}
