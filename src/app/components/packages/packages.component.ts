import { Component } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';

interface Package {
  name: string;
  price: number;
  type: 'veg' | 'nonveg';
  image: string;
}

@Component({
  selector: 'app-packages',
  standalone: true,
  imports: [NgFor, NgClass],
  templateUrl: './packages.component.html',
  styleUrl: './packages.component.css'
})
export class PackagesComponent {
  activeFilter = 'all';
  activePriceTab = 0;

  allPackages: Package[] = [
    { name: 'Tandoori Taal', price: 899, type: 'nonveg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/House%20Party.webp' },
    { name: 'Alpha Pack', price: 769, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Birthday.webp' },
    { name: 'Rockstar', price: 719, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Premium.webp' },
    { name: 'Heropanti', price: 699, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Office.webp' },
    { name: 'Dhamaal Pack', price: 669, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Anniversary.webp' },
    { name: 'Super Pack', price: 639, type: 'nonveg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/House%20Party.webp' },
    { name: 'House Party', price: 629, type: 'nonveg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Birthday.webp' },
    { name: 'Gamma Pack', price: 629, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Premium.webp' },
    { name: 'Multiplex', price: 579, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Office.webp' },
    { name: 'Desi Dumdar', price: 569, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Anniversary.webp' },
    { name: 'Cocktail Party', price: 549, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/House%20Party.webp' },
    { name: 'Desi Bahar', price: 539, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Birthday.webp' },
    { name: 'Punjabi Tadka', price: 509, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Premium.webp' },
    { name: 'Live Pizza Party', price: 499, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Office.webp' },
    { name: 'Live Pasta Station', price: 499, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Anniversary.webp' },
    { name: 'NinjaBox + Live Bread', price: 499, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/House%20Party.webp' },
    { name: 'Classic Indian', price: 489, type: 'nonveg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Birthday.webp' },
    { name: 'Desi Darbar', price: 479, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Premium.webp' },
    { name: 'Party Sharty', price: 449, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Office.webp' },
    { name: 'Party Packs', price: 439, type: 'nonveg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Anniversary.webp' },
    { name: 'Basic Indian', price: 399, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/House%20Party.webp' },
    { name: 'Biryani Combo', price: 399, type: 'nonveg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Birthday.webp' },
    { name: 'Biryani n More', price: 399, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Premium.webp' },
    { name: 'Pappu ki Chaat', price: 249, type: 'veg', image: 'https://d3t167u6bqq6i3.cloudfront.net/frontend/NEWUI/services/Office.webp' },
  ];

  get filteredPackages(): Package[] {
    return this.activeFilter === 'all'
      ? this.allPackages
      : this.allPackages.filter(p => p.type === this.activeFilter);
  }

  setFilter(f: string): void {
    this.activeFilter = f;
  }

  setPriceTab(i: number): void {
    this.activePriceTab = i;
  }
}
