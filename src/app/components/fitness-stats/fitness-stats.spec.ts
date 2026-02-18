import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FitnessStats } from './fitness-stats';

describe('FitnessStats', () => {
  let component: FitnessStats;
  let fixture: ComponentFixture<FitnessStats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FitnessStats],
    }).compileComponents();

    fixture = TestBed.createComponent(FitnessStats);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
