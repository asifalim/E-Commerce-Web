import {Component, OnInit} from '@angular/core';
import {Router, RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {MatToolbar} from "@angular/material/toolbar";
import {MatButton} from "@angular/material/button";
import {UserStorageService} from "./pages/security/user-storage.service";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatToolbar, RouterLink, MatButton, RouterLinkActive, NgIf],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  isAdminLoggedIn: boolean = UserStorageService.isAdminLoggedIn();
  isCustomerLoggedIn: boolean = UserStorageService.isCustomerLoggedIn();
  constructor(private router: Router) {
  }
  ngOnInit(): void {
      console.log('App Component Initialized');
      this.router.events.subscribe(event => {
        this.isAdminLoggedIn = UserStorageService.isAdminLoggedIn();
        this.isCustomerLoggedIn = UserStorageService.isCustomerLoggedIn();
      })
  }
  logout(){
    UserStorageService.logout();
    this.router.navigate(['/login']);
  }
}
