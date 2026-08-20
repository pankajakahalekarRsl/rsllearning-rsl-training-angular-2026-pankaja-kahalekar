import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskflowHeader } from './taskflow-header/taskflow-header';
import { TaskflowFooter } from './taskflow-footer/taskflow-footer';
import { TaskflowNavbar} from './taskflow-navbar/taskflow-navbar';

@Component({
  selector: 'pkahalek-root',
  imports: [RouterOutlet, TaskflowHeader, TaskflowFooter, TaskflowNavbar],
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('taskflow');
}
