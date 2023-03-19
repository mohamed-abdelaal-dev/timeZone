import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss']
})
export class CategoriesComponent implements OnInit {

  constructor() {}

    // categories
    categories: any[] = [
      {
        image: "../../../assets/images/categories/10.webp",
        btn: 'View'
      },
      {
        image: "../../../assets/images/categories/11.webp",
        btn: 'View'
      },
      {
        image: "../../../assets/images/categories/19.avif",
        btn: 'View'
      },
      {
        image: "../../../assets/images/categories/25_off_Sep_2022_540x.webp",
        btn: 'View'
      },
      {
        image: "../../../assets/images/categories/10.webp",
        btn: 'View'
      },
      {
        image: "../../../assets/images/categories/11.webp",
        btn: 'View'
      },
      {
        image: "../../../assets/images/categories/19.avif",
        btn: 'View'
      },
      {
        image: "../../../assets/images/categories/25_off_Sep_2022_540x.webp",
        btn: 'View'
      }
    ]

  ngOnInit(): void {


    scroll({
      top: 0,
      left: 0,
      behavior: 'smooth'
});
  }

}
