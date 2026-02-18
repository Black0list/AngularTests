import { Component, computed, signal, Input } from '@angular/core';
import { Activity } from '../../models/activity.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fitness-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fitness-stats.html',
  styleUrl: './fitness-stats.css',
})
export class FitnessStats {
  activities = signal<Activity[]>([]);

  @Input() set data(value: Activity[] | null) {
    if (value) this.activities.set(value);
  }

  totalDuration = computed(() =>
    this.activities().reduce((sum, a) => sum + a.duration, 0)
  );

  mostFrequentActivity = computed(() => {
    const list = this.activities();
    if (list.length === 0) return 'N/A';
    const counts: Record<string, number> = {};
    list.forEach(a => counts[a.type] = (counts[a.type] || 0) + 1);
    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
  });
}
