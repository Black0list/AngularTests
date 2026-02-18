import { Component } from '@angular/core';
import { HealthService } from '../../services/health';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(public healthService: HealthService) { }
}
