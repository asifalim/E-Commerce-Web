import {Component, OnInit} from '@angular/core';
import {MatButton, MatMiniFabButton} from "@angular/material/button";
import {MatIcon} from "@angular/material/icon";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatError, MatFormField, MatHint, MatInput, MatLabel} from "@angular/material/input";
import {NgForOf, NgIf} from "@angular/common";
import {MatCard, MatCardTitle} from "@angular/material/card";
import {MatOption, MatSelect} from "@angular/material/select";
import {AdminService} from "../admin.service";
import {Router} from "@angular/router";
import {MatSnackBar} from "@angular/material/snack-bar";

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    MatButton,
    MatIcon,
    ReactiveFormsModule,
    MatInput,
    MatFormField,
    MatLabel,
    MatError,
    NgIf,
    MatCardTitle,
    MatCard,
    MatMiniFabButton,
    MatSelect,
    MatOption,
    NgForOf,
    MatHint
  ],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit{

  productForm!: FormGroup;
  selectedFile!: File;
  imagePreview!: string | ArrayBuffer | null;
  categories: any = [];

  constructor(private fb: FormBuilder,
              private adminService: AdminService,
              private router: Router,
              private snackBar: MatSnackBar) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      price: [null, Validators.required],
      categoryId: [null, Validators.required]
    })
  }

    ngOnInit(): void {
        console.log('product component initialized');
        this.getAllCategories();
    }

  onFileSelected(event: any){
      this.selectedFile = event.target.files[0];
      this.previewImage();
  }

  previewImage(){
    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result;
    }
    reader.readAsDataURL(this.selectedFile);
  }

    getAllCategories(){
       this.adminService.getAllCategories().subscribe(res => {
         if(res){
           this.categories = res;
         }
       })
    }

  removeImage(){

  }

  onSubmit(){
      if(this.productForm.invalid)return;
      const formData = new FormData;
      formData.append('name', this.productForm.value.name);
      formData.append('price', this.productForm.value.price);
      formData.append('description', this.productForm.value.description || '');
      formData.append('categoryId', this.productForm.value.categoryId);
      formData.append('img', this.selectedFile);
      this.adminService.addProduct(formData).subscribe(res => {
        if(res){
          this.snackBar.open('Product Added Successfully', 'close', {
            duration: 2000
          })
          this.router.navigateByUrl('/admin/dashboard');
        }
      })
  }

}
