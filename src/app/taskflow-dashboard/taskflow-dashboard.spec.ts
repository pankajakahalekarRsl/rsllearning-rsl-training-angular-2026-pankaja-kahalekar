import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskflowDashboard } from './taskflow-dashboard';

describe('TaskflowDashboard', () => {
  let component: TaskflowDashboard;
  let fixture: ComponentFixture<TaskflowDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskflowDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskflowDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
