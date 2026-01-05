import { Component, inject } from '@angular/core';
import { App } from '../app';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // Access the title signal from the App component
  title = inject(App).title;
  conferences = [
    {
      city: 'France',
      desc: 'The largest country in Western Europe, has long been a gateway between the continent’s northern and southern regions.',
      img: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
      topics: ['Architecture and Fine Arts', 'Cultural Events', 'Safety and Security']
    },
    {
      city: 'Seoul',
      desc: 'Korean Sŏul, formally Sŏul-t’ŭkpyŏlsi (“Special City of Seoul”), city and capital of South Korea (the Republic of Korea).',
      img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
      topics: ['Humanities and Arts', 'Cultural Events', 'Safety and Security']
    },
    {
      city: 'San Francisco',
      desc: 'It is a cultural and financial centre of the western United States and one of the country’s most cosmopolitan cities.',
      img: 'https://images.unsplash.com/photo-1517960413843-0aee8e2d471c?auto=format&fit=crop&w=400&q=80',
      topics: ['Science and Techology', 'Cultural Events', 'Safety and Security']
    },
    {
      city: 'Boston',
      desc: 'Best known for its famous baked beans, Fenway Park, The Boston Marathon, and of course for the bar from Cheers.',
      img: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
      topics: ['Engineering and Tech', 'Cultural Events', 'Safety and Security']
    }
  ];
}
