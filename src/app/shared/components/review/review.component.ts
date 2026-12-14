import { Component, Input } from '@angular/core';

@Component({
  standalone: false,
  selector: 'review',
  templateUrl: './review.component.html',
  styleUrls: ['./review.component.scss'],
})
export class ReviewComponent {
  @Input() name!: string;
  @Input() rate!: number;
  @Input() image!: string;
  @Input() desc!: string;
}
