import { Component, Input } from '@angular/core';

@Component({
  standalone: false,
  selector: 'rating',
  templateUrl: './rating.component.html',
  styleUrls: ['./rating.component.scss'],
})
export class RatingComponent {
  // t= 100
  @Input() currentRate!: number;
  @Input() action: boolean = true;
}
