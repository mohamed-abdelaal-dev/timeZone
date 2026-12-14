import { Component, Input } from '@angular/core';

@Component({
  standalone: false,
  selector: 'big-title',
  templateUrl: './big-title.component.html',
  styleUrls: ['./big-title.component.scss'],
})
export class BigTitleComponent {
  @Input() title!: string;
}
