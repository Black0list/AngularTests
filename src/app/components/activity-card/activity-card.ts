import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Activity } from '../../models/activity.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-activity-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activity-card.html',
  styleUrl: './activity-card.css',
})
export class ActivityCard {
  @Input() activity!: Activity;
  @Output() delete = new EventEmitter<number>();

  onDelete() {
    this.delete.emit(this.activity.id);
  }

  getIntensityColor(): string {
    switch (this.activity.intensity) {
      case 'low': return '#e8f5e9';
      case 'medium': return '#fff3e0';
      case 'high': return '#ffebee';
      default: return 'white';
    }
  }
}
