import { Routes } from '@angular/router';
import {LoginComponent} from "./pages/login/login.component";
import {SignupComponent} from "./pages/signup/signup.component";
import {CustomerComponent} from "./pages/customer/customer.component";

export const routes: Routes = [
  {path: 'login', component: LoginComponent},
  {path: 'register', component: SignupComponent},
  {path: 'customer', component: CustomerComponent},
  {path: '', redirectTo: '/login', pathMatch: "full"}
];
