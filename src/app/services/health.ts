import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HealthService {
  private totalCaloriesSource = new BehaviorSubject<number>(0);
  totalCalories$ = this.totalCaloriesSource.asObservable();

  setTotalCalories(calories: number) {
    this.totalCaloriesSource.next(calories);
  }
}
