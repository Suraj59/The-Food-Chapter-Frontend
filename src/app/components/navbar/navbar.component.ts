import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  toggleMenu(): void {
    document.getElementById('sideMenu')?.classList.toggle('active');
    document.getElementById('sideMenuOverlay')?.classList.toggle('active');
  }
}
