import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss']
})
export class OrdersComponent implements OnInit {
  loading = false;
  previous = true;
  current = false;
  _previous: any;
  _current: any;
  btnC: any;
  btnP: any;
  // curentLang: string;

  constructor() { }

  previousOrders = [
    {
      id: 998877,
      price: 150.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
    {
      id: 998877,
      price: 150.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
    {
      id: 998877,
      price: 150.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
    {
      id: 998877,
      price: 150.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
    {
      id: 998877,
      price: 200.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
    {
      id: 998877,
      price: 200.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
    {
      id: 998877,
      price: 200.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
    {
      id: 998877,
      price: 200.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
    {
      id: 998877,
      price: 200.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
  ]

  currentOrders = [
    {
      id: 11233,
      price: 200.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
    {
      id: 11233,
      price: 200.00,
      dateTime: new Date().toLocaleString(),
      status: 'Waiting'
    },
    {
      id: 11233,
      price: 200.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
    {
      id: 11233,
      price: 200.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
    {
      id: 11233,
      price: 200.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
    {
      id: 11233,
      price: 200.00,
      dateTime: new Date().toLocaleString(),
      status: 'Done'
    },
  ]

  // currentOrders() {
  // this.startLoading();
  // let header = new HttpHeaders({
  //   Authorization: localStorage.getItem('Token') ?? '',
  //   BranchId: localStorage.getItem('BranchId') ?? '',
  // });
  // this.loading = true;
  // this.http.getIdHeader(Order.getCurrentOrders, '1', header).subscribe({
  //   next: (res) => {
  //     this.stopLoading();
  //     this.loading = false;
  //     this._current = res.result.orders;
  //     console.log('qqqq', this._current);
  //   },
  //   error: (err) => {
  //     console.log('qqqq',err);
  //   },
  // });
  // }

  // previousOrders() {
  //   this.startLoading();
  //   let header = new HttpHeaders({
  //     Authorization: localStorage.getItem('Token') ?? '',
  //     BranchId: localStorage.getItem('BranchId') ?? '',
  //   });
  //   this.loading = true;
  //   this.http.getIdHeader(Order.getOldOrders, '1', header).subscribe({
  //     next: (res) => {
  //       this.stopLoading();
  //       this.loading = false;
  //       this._previous = res.result.orders;
  //       console.log('qqqqq', this._previous);
  //     },
  //     error: (err) => {
  //       console.log('qqqq',err);
  //     },
  //   });
  // }

  previousShow() {
    this.current = false;
    let btnPrevious = document.getElementById('previous');
    this.btnP = btnPrevious;
    btnPrevious?.classList.add('active');
    this.btnC?.classList.remove('active');
  }
  currentShow() {
    // this.previous = true;
    this.current = true;
    let btnCurrent = document.getElementById('current');
    this.btnC = btnCurrent;
    btnCurrent?.classList.add('active');
    this.btnP?.classList.remove('active');
  }

  ngOnInit(): void {
    // this.currentOrders();
    // this.previousOrders();

    this.previousShow();
    this.currentShow();
  }
  // startLoading() {
  //   this.loadingBar.start();
  //   this.spinner.show();
  // }

  // stopLoading() {
  //   this.loadingBar.complete();
  //   this.spinner.hide();
  // }
}
