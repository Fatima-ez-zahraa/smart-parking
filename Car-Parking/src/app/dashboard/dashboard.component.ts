import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {render} from 'creditcardpayments/creditCardPayments';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  constructor(private router: Router) {
    /*render(
        {
          id:'#myPaypalButtons',
          currency:'USD',
          value:'100.00',
          onApprove:(details) => {
            alert('Transaction Successfull');
          }
        }
    );*/
  }

  ngOnInit(): void {
    this.checkLogin();
  }

  // tslint:disable-next-line:typedef
  checkLogin(){
    if (sessionStorage.length == 0){
      this.router.navigate(['login']);
    }
  }

    dash() {
        window.location.href = '/dashboard/bookings';
    }
}

