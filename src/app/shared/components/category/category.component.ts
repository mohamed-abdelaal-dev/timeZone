import { Component, Input } from '@angular/core';

@Component({
  standalone: false,
  selector: 'category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent {
  @Input() category: any;
}
