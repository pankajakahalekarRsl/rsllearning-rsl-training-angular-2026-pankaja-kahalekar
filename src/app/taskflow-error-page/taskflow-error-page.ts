import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'pkahalek-taskflow-error-page',
  imports: [],
  templateUrl: './taskflow-error-page.html',
  styleUrl: './taskflow-error-page.css',
})
export class TaskflowErrorPage {
  private router = inject(Router);

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
