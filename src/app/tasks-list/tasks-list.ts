import { Component, computed, inject, signal } from '@angular/core';
import { TaskService } from '../services/task-service';
import { Task } from '../models/task';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'pkahalek-tasks-list',
  imports: [TitleCasePipe, RouterLink],
  templateUrl: './tasks-list.html',
  styleUrl: './tasks-list.css',
})
export class TasksList {
  private taskService = inject(TaskService);
  private router = inject(Router);
  tasks = signal<Task[]>([]);
  error = signal<string | null>(null);
  loading = signal(false);

  ngOnInit() {
    this.loading.set(true);
    this.taskService.getTasks().subscribe({
      next: (data) => this.tasks.set(data),
      error: (err: HttpErrorResponse) => {
        if (err.status === 404) {
          this.error.set('Books not found.');
        } else if (err.status === 0) {
          this.error.set('Network error — check your connection.');
        } else {
          this.error.set(`Server error: ${err.status}`);
        }
        console.log(this.error());
        this.router.navigate(['/error']);
      },
      complete: () => {
        console.log('Tasks list fetching request complete');
        this.loading.set(false);
      },
    });
  }

  // derived (read-only) state — recomputes automatically
  completedTaskCount = computed(() => this.tasks().filter((b) => b.completed === true).length);
  pendingTasks = computed(() => this.tasks().length - this.completedTaskCount()); 
  
  // Note: Changes are temporary and only reflected on the list page; server data is not updated.
  toggleTask(task: Task): void {
    this.tasks.update((tasks) =>
      tasks.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t)),
    );
  }
}
