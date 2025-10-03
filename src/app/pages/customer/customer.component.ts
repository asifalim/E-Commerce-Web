import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [],
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.scss']
})
export class CustomerComponent implements OnInit{
    ngOnInit(): void {
        console.log('customer component initialized');
    }

}
