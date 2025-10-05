import {Component, OnInit} from '@angular/core';
import {MatIcon} from "@angular/material/icon";
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatCard} from "@angular/material/card";
import {DecimalPipe, NgForOf} from "@angular/common";
import {AdminService} from "../admin.service";
import {Router} from "@angular/router";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {FormsModule} from "@angular/forms";
import {MatInput} from "@angular/material/input";
import {MatSnackBar} from "@angular/material/snack-bar";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    MatIcon,
    MatButton,
    MatCard,
    NgForOf,
    DecimalPipe,
    MatFormField,
    MatLabel,
    FormsModule,
    MatIconButton,
    MatInput
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit{
  filteredProducts: any[] = [];
  searchText = '';

  constructor(private adminService: AdminService,
              private router: Router,
              private snackBar: MatSnackBar) {
  }

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(){
    this.adminService.getAllProducts().subscribe(res => {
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
    this.adminService.filterProducts(this.searchText).subscribe(res => {
      if(res){
          res.forEach((element: { imgUrl: string; byteImg: string; }) => {
            element.imgUrl = 'data:image/jpeg;base64,' + element.byteImg;
            this.filteredProducts.push(element);
          })
      }
    })
  }

  onEdit(id: number): void {
     this.adminService.getProduct(id).subscribe(() => {
        this.router.navigateByUrl('/admin/dashboard');
     })
  }

  onDelete(id: number): void {
     this.adminService.deleteProduct(id).subscribe(() => {
       this.getAllProducts();
       this.snackBar.open('Product deleted successfully', 'close', {
         duration: 2000
       });
     })
  }

}
