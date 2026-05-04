import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-occasions',
  standalone: true,
  imports: [NgFor],
  templateUrl: './occasions.component.html',
  styleUrl: './occasions.component.css'
})
export class OccasionsComponent {
  occasions = [
    { name: 'House Party', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/House%20Party.webp' },
    { name: 'Birthday', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Birthday.webp' },
    { name: 'Premium', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Premium.webp' },
    { name: 'Office', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Office.webp' },
    { name: 'Anniversary', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Anniversary.webp' },
    { name: 'Pooja', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/OcasionModel/Pooja.webp' },
    { name: 'Wedding', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Wedding.webp' },
    { name: 'Festival', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Birthday.webp' },
  ];
}
