import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface City {
  name: string;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class CityService {
  readonly cities: City[] = [
    { name: 'Bangalore', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/cities_webp/bangloreNew.webp' },
    { name: 'Gurgaon', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/cities_webp/gurgaon.webp' },
    { name: 'Delhi', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/cities_webp/delhi.webp' },
    { name: 'Noida', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/cities_webp/noida.webp' },
    { name: 'Mumbai', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/cities_webp/mumbai.webp' },
    { name: 'Thane', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/cities_webp/thane.webp' },
    { name: 'Navi-Mumbai', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/cities_webp/navi-mumbai.webp' },
    { name: 'Ghaziabad', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/cities_webp/ghaziabad.webp' },
    { name: 'Pune', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/cities_webp/fort.webp' },
    { name: 'Chennai', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/cities_webp/chennai.webp' },
    { name: 'Hyderabad', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/cities_webp/hyderabad.webp' },
    { name: 'Chandigarh', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/cities_webp/chandigarh.webp' },
  ];

  private selectedCitySubject = new BehaviorSubject<string>('Bangalore');
  selectedCity$ = this.selectedCitySubject.asObservable();

  private modalOpenSubject = new BehaviorSubject<boolean>(false);
  modalOpen$ = this.modalOpenSubject.asObservable();

  selectCity(city: string): void {
    this.selectedCitySubject.next(city);
    this.closeModal();
  }

  openModal(): void {
    this.modalOpenSubject.next(true);
  }

  closeModal(): void {
    this.modalOpenSubject.next(false);
  }
}
