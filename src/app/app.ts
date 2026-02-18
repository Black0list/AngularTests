import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ActivityList } from './components/activity-list/activity-list';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ActivityList, Header],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular-exercises');
}
