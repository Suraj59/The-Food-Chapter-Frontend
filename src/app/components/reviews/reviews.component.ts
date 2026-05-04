import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

interface Review {
  initials: string;
  name: string;
  text: string;
}

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [NgFor],
  templateUrl: './reviews.component.html',
  styleUrl: './reviews.component.css'
})
export class ReviewsComponent {
  reviews: Review[] = [
    { initials: 'AR', name: 'Ananya Rai', text: 'I ordered ninja buffet service for the third time. This time food was best out of all 3 times. All my guests liked the food. There was no extra oil and masala. The food was like a home cooked meal. Dahi vadas we\'re too good...' },
    { initials: 'RM', name: 'Robin Max Almeida', text: 'Ordered food at the last moment for them and turned out to be the best decision. Firstly punctuality and then is the quality of food. No regrets to hold people enjoyed every bit of it. Would definitely recommend them.' },
    { initials: 'SR', name: 'Sowmya Ravindranath', text: 'Myself and my guests enjoyed the food. The packaging was excellent and it was hassle free on my side. I could enjoy the party without any stress. \uD83D\uDE0A Thank you very much for your wonderful service.' },
    { initials: 'UK', name: 'Uma Krrishna', text: 'I thoroughly enjoyed the meal, it was really tasty! However, the veg seekh kababs were slightly mashed, making it difficult to serve them properly. Nonetheless, I appreciate that the food was delivered in well-packed...' },
    { initials: 'NT', name: 'Naresh Thawal', text: 'Overall good experience with your team and cooperation. Food quality and arrangements are superb. Very punctual about timing. Would like to work in future best of luck \uD83E\uDD1E' },
  ];
}
