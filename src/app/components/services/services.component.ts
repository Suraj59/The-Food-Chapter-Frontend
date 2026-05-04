import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [NgFor],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  services = [
    { name: '4 Hr Delivery', image: 'https://caterninja.com/NEWUI/services/4hr-delivery.webp' },
    { name: '8 Hr Delivery', image: 'https://caterninja.com/NEWUI/services/8hr-delivery.webp' },
    { name: 'Bulk Food', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/desktop/bulk-food.webp' },
    { name: 'Buffet Services', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/desktop/bulk-food.webp' },
    { name: 'Live Experiences', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/desktop/bulk-food.webp' },
    { name: 'Customize', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/desktop/bulk-food.webp' },
    { name: 'Live Bread', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/desktop/bulk-food.webp' },
    { name: 'Snack Box', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/desktop/bulk-food.webp' },
    { name: 'MealBox', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/desktop/bulk-food.webp' },
  ];
}
