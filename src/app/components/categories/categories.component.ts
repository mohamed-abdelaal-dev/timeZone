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
      },
      {
        image: "../../../assets/images/categories/11.webp",
      },
      {
        image: "../../../assets/images/categories/19.avif",
      },
      {
        image: "../../../assets/images/categories/25_off_Sep_2022_540x.webp",
      },
      {
        image: "../../../assets/images/categories/10.webp",
      },
      {
        image: "../../../assets/images/categories/11.webp",
      },
      {
        image: "../../../assets/images/categories/19.avif",
      },
      {
        image: "../../../assets/images/categories/25_off_Sep_2022_540x.webp",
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
