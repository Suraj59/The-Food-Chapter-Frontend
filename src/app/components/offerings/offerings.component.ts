import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

interface Offering {
  name: string;
  image: string;
  features: string[];
  badge?: string;
  loved?: boolean;
  nameClass?: string;
}

@Component({
  selector: 'app-offerings',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './offerings.component.html',
  styleUrl: './offerings.component.css'
})
export class OfferingsComponent {
  offerings: Offering[] = [
    {
      name: 'NinjaBox',
      image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/of/ninjabox.webp',
      features: ['No Mess, No Stress', 'Live Food Experiences', 'Eco-Friendly Convenience'],
      badge: 'For 10+ Guests',
      loved: true,
    },
    {
      name: 'NinjaBuffet',
      image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/of/ninjabuffet.webp',
      features: ['Hassle-Free Setup & Cleanup', 'Live Food Experiences', 'Professional Service Staff'],
      badge: 'For 10+ Guests',
      loved: true,
      nameClass: 'buffet',
    },
    {
      name: 'NinjaLive',
      image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/of/ninjalive.webp',
      features: ['Live Cooking Stations', 'Interactive Experience', 'Fresh & Hot Food'],
      badge: 'For 10+ Guests',
    },
    {
      name: 'SnackBox',
      image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/of/snackbox.webp',
      features: ['Perfect for Small Gatherings', 'Ready to Serve', 'Variety of Options'],
    },
    {
      name: 'MealBox',
      image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/of/mealbox.webp',
      features: ['Complete Meals', 'Individual Portions', 'Corporate Friendly'],
    },
  ];
}
