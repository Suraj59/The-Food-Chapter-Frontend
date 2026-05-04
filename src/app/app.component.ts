import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { SideMenuComponent } from './components/side-menu/side-menu.component';
import { AnnouncementBarComponent } from './components/announcement-bar/announcement-bar.component';
import { LocationBarComponent } from './components/location-bar/location-bar.component';
import { CityModalComponent } from './components/city-modal/city-modal.component';
import { OccasionsComponent } from './components/occasions/occasions.component';
import { ServicesComponent } from './components/services/services.component';
import { HeroBannerComponent } from './components/hero-banner/hero-banner.component';
import { PackagesComponent } from './components/packages/packages.component';
import { CustomCtaComponent } from './components/custom-cta/custom-cta.component';
import { OfferingsComponent } from './components/offerings/offerings.component';
import { NewsComponent } from './components/news/news.component';
import { VideosComponent } from './components/videos/videos.component';
import { ReviewsComponent } from './components/reviews/reviews.component';
import { SiteFooterComponent } from './components/site-footer/site-footer.component';
import { BottomNavComponent } from './components/bottom-nav/bottom-nav.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent, SideMenuComponent, AnnouncementBarComponent,
    LocationBarComponent, CityModalComponent, OccasionsComponent,
    ServicesComponent, HeroBannerComponent, PackagesComponent,
    CustomCtaComponent, OfferingsComponent, NewsComponent,
    VideosComponent, ReviewsComponent, SiteFooterComponent, BottomNavComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {}
