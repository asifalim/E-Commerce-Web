import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardComponent} from "./dashboard/dashboard.component";
import {AdminComponent} from "./admin.component";
import {CategoryComponent} from "./category/category.component";
import {ProductComponent} from "./product/product.component";

const routes: Routes = [
  { path: '', component: AdminComponent},
  { path: 'dashboard', component: DashboardComponent},
  { path: 'category', component: CategoryComponent},
  { path: 'product', component: ProductComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
