import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'pkahalek-taskflow-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './taskflow-navbar.html',
  styleUrl: './taskflow-navbar.css',
})
export class TaskflowNavbar {}