import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-prod-details',
  templateUrl: './prod-details.component.html',
  styleUrls: ['./prod-details.component.scss']
})
export class ProdDetailsComponent implements OnInit {


  constructor() { }


  prodDetails =
  {
    title:"MEN'S SHOES FASHION",
    reviews:41,
    rating:4,
    details:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates ipsam minima inventore exercitationem vel ab obcaecati perspiciatis, iusto quaerat porro!",

  }

  ngOnInit(): void {

  }

}
