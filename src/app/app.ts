import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { Partners } from './partners/partners';
import { About } from './about/about';
import { Join } from './join/join';

@Component({
  selector: 'app-root',
  imports: [RouterModule, RouterOutlet, Partners, About, Join],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Make title public so it can be accessed by child components
  readonly title = signal('prelim_badge');
}
