import {Component, OnInit} from '@angular/core';
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {NgIf} from "@angular/common";
import {MatButton} from "@angular/material/button";
import {MatInput} from "@angular/material/input";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {AdminService} from "../admin.service";
import {Router} from "@angular/router";
import {MatSnackBar} from "@angular/material/snack-bar";

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [
    MatLabel,
    MatError,
    NgIf,
    MatButton,
    MatFormField,
    MatInput,
    ReactiveFormsModule
  ],
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent implements OnInit{
  categoryForm!: FormGroup;
  constructor(private fb:FormBuilder,
              private adminService: AdminService,
              private router: Router,
              private snackBar: MatSnackBar) {
    this.categoryForm = this.fb.group({
      name: [null, Validators.required],
      description: [null, Validators.required]
    });
  }
    ngOnInit(): void {
        console.log('category initialized');
    }

  onSubmit(){
    if(this.categoryForm.invalid)return;
    const categoryDto = {
      ...this.categoryForm.value
    }
    this.adminService.addCategory(categoryDto).subscribe(res => {
      if(res){
        this.snackBar.open('Category Added Successfully', 'Close', {
          duration: 2000,
          panelClass: 'error-snackbar'
        });
        this.router.navigateByUrl('/admin/dashboard');
      }
    })
  }

}
