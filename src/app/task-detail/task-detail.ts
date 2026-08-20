import { Component, inject, input, signal } from '@angular/core';
import { TaskService } from '../services/task-service';
import { Task } from '../models/task';
import { PriorityLabelPipe } from '../pipes/priority-label-pipe';
import { TitleCasePipe, DatePipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'pkahalek-task-detail',
  imports: [PriorityLabelPipe, TitleCasePipe, DatePipe],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetail {
  private taskService = inject(TaskService);
  private router = inject(Router);
  readonly id = input.required<string>();
  loading = signal(false);
  task = signal<Task | undefined>(undefined);

  ngOnInit() {
    this.loading.set(true);
    this.taskService.getTask(this.id()).subscribe({
      next: (t) => {
        this.task.set(t);
        this.loading.set(false);
      },
      error: () => {
       this.router.navigate(['/error']);
      },
      complete: () => {
        console.log('Task fetching request completed');
        this.loading.set(false);

      },
    });
  }
}
