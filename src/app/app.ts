import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ActivityList } from './components/activity-list/activity-list';
import { Header } from './components/header/header';
import { UserProfile } from './components/user-profile/user-profile';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ActivityList, Header, UserProfile],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular-exercises');
}
