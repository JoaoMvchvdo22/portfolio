import { Component, input } from '@angular/core';
import { Technology } from '../../models/technology';

@Component({
  selector: 'app-technology-card',
  imports: [],
  templateUrl: './technology-card.html',
  styleUrl: './technology-card.scss',
})
export class TechnologyCard {
  technology = input.required<Technology>();

}
