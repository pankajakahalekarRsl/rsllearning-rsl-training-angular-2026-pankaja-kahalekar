import { inject, Service } from '@angular/core';
import { Task } from '../models/task';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = 'https://playground.mockoon.com/todos';

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl, { params: { limit: 15 } });
  }

  getTask(id: string): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/${id}`);
  }
}
