import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { CityService } from '../../services/city.service';

@Component({
  selector: 'app-location-bar',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './location-bar.component.html',
  styleUrl: './location-bar.component.css'
})
export class LocationBarComponent {
  constructor(public cityService: CityService) {}

  openCityModal(): void {
    this.cityService.openModal();
  }
}
