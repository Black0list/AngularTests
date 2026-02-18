import { Component, OnInit } from '@angular/core';
import { Activity } from '../../models/activity.model';
import { ActivityCard } from '../activity-card/activity-card';
import { FitnessStats } from '../fitness-stats/fitness-stats';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivityService } from '../../services/activity';
import { HealthService } from '../../services/health';
import { Observable, catchError, of, tap } from 'rxjs';

@Component({
  selector: 'app-activity-list',
  standalone: true,
  imports: [CommonModule, ActivityCard, FitnessStats, FormsModule],
  templateUrl: './activity-list.html',
  styleUrl: './activity-list.css',
})
export class ActivityList implements OnInit {
  activities$: Observable<Activity[]> | undefined;
  searchText: string = '';
  errorMessage: string = '';

  constructor(
    private activityService: ActivityService,
    private healthService: HealthService
  ) { }

  ngOnInit(): void {
    this.loadActivities();
  }

  loadActivities() {
    this.activities$ = this.activityService.getActivities().pipe(
      tap(activities => {
        const total = activities.reduce((sum, a) => sum + a.calories, 0);
        this.healthService.setTotalCalories(total);
      }),
      catchError(err => {
        this.errorMessage = 'Failed to load activities.';
        return of([]);
      })
    );
  }

  deleteActivity(id: number) {
    this.activityService.deleteActivity(id.toString()).subscribe({
      next: () => this.loadActivities(),
      error: () => this.errorMessage = 'Failed to delete activity.'
    });
  }
}
