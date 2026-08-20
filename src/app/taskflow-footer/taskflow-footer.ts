import { Component } from '@angular/core';

@Component({
  selector: 'pkahalek-taskflow-footer',
  template: `
    <footer>
      <p>TaskFlow @2025</p>
    </footer>
  `,
  styles: [`
    footer {
      background-color: #f0ebeb;
      text-align: center;
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
    }
  `]
})
export class TaskflowFooter {}
