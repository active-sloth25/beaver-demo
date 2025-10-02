import { Component, input } from '@angular/core';

@Component({
  selector: 'app-details-card',
  imports: [],
  templateUrl: './details-card.component.html',
  styleUrl: './details-card.component.scss',
})
export class DetailsCardComponent {
  icon = input();
  content = input();
  title = input();
  titleClass = input();
  contentClass = input();
}
