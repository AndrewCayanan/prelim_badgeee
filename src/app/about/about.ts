import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  infoVisible = false;
  giftVisible = false;

  showInfo() {
    this.infoVisible = !this.infoVisible;
  }

  learnMore() {
    window.open('https://www.facebook.com/andrew.cayanan1', '_blank');
  }

  showGift() {
    this.giftVisible = true;
    setTimeout(() => this.giftVisible = false, 4000);
  }
}
