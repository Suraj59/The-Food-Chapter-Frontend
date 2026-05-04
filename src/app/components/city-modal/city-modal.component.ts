import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { CityService } from '../../services/city.service';

@Component({
  selector: 'app-city-modal',
  standalone: true,
  imports: [AsyncPipe, NgFor, NgIf],
  templateUrl: './city-modal.component.html',
  styleUrl: './city-modal.component.css'
})
export class CityModalComponent {
  constructor(public cityService: CityService) {}

  onOverlayClick(): void {
    this.cityService.closeModal();
  }

  selectCity(name: string): void {
    this.cityService.selectCity(name);
  }
}
