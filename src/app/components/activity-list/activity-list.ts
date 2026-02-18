import { Component } from '@angular/core';
import { Activity } from '../../models/activity.model';
import { ActivityCard } from '../activity-card/activity-card';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-activity-list',
  standalone: true,
  imports: [CommonModule, ActivityCard, FormsModule],
  templateUrl: './activity-list.html',
  styleUrl: './activity-list.css',
})
export class ActivityList {
  activities: Activity[] = [
    { id: 1, type: 'Running', duration: 30, calories: 300, intensity: 'high', date: '2026-02-18' },
    { id: 2, type: 'Yoga', duration: 45, calories: 150, intensity: 'low', date: '2026-02-18' },
    { id: 3, type: 'Cycling', duration: 60, calories: 400, intensity: 'medium', date: '2026-02-18' },
  ];

  searchText: string = '';

  get filteredActivities() {
    return this.activities.filter(a =>
      a.type.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  deleteActivity(id: number) {
    this.activities = this.activities.filter(a => a.id !== id);
  }
}
