import { Routes } from '@angular/router';
import {LoginComponent} from "./pages/login/login.component";
import {SignupComponent} from "./pages/signup/signup.component";
import {DashboardComponent} from "./pages/admin/dashboard/dashboard.component";

export const routes: Routes = [
  {path: 'login', component: LoginComponent},
  {path: 'register', component: SignupComponent},
  {path: '', redirectTo: '/login', pathMatch: "full"},
  {
    path: 'admin',
    loadChildren: ()=> import('./pages/admin/admin.module').then(m=>m.AdminModule)
  },
  {
    path: 'customer',
    loadChildren: () => import('./pages/customer/customer.module').then(m=>m.CustomerModule)
  }
];
