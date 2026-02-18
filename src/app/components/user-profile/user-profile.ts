import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile {
  profileForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      weight: ['', [Validators.required, Validators.min(30), Validators.max(250)]],
      calorieGoal: ['', [Validators.required, this.calorieMultipleValidator, this.bmrValidator]]
    });
  }

  calorieMultipleValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value && value % 50 !== 0) {
      return { notMultipleOf50: true };
    }
    return null;
  }

  bmrValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value && value < 1200) {
      return { belowBMR: true };
    }
    return null;
  }

  onSubmit() {
    if (this.profileForm.valid) {
      console.log('Profile Updated:', this.profileForm.value);
    }
  }
}
