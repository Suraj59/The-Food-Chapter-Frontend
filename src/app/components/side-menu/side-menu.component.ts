import { Component } from '@angular/core';

@Component({
  selector: 'app-side-menu',
  standalone: true,
  templateUrl: './side-menu.component.html',
  styleUrl: './side-menu.component.css'
})
export class SideMenuComponent {
  close(): void {
    document.getElementById('sideMenu')?.classList.remove('active');
    document.getElementById('sideMenuOverlay')?.classList.remove('active');
  }
}
