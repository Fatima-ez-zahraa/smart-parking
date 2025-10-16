import { Component, OnInit } from '@angular/core';
import { render } from 'creditcardpayments/creditCardPayments';
@Component({
  selector: 'app-payments',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.css']
})
export class PaymentsComponent implements OnInit {

  constructor() {
    render(
        {
          id:'#myPaypalButtons',
          currency:'USD',
          value:'100.00',
          onApprove:(details) => {
alert('Transaction Successfull');
          }
  }
    );
  }

  ngOnInit(): void {
  }


}
