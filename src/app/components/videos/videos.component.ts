import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-videos',
  standalone: true,
  imports: [NgFor],
  templateUrl: './videos.component.html',
  styleUrl: './videos.component.css'
})
export class VideosComponent {
  videoIds = [
    'pHpIepzwpBY', 'XdmsLnUngmM', 'bZ-5IXC9iw8',
    'mldbtKx1G88', '9iSdnLLZuSE', 'cc-OPEDjRWo',
  ];
}
