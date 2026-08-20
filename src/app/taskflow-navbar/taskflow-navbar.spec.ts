import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskflowNavbar } from './taskflow-navbar';

describe('TaskflowNavbar', () => {
  let component: TaskflowNavbar;
  let fixture: ComponentFixture<TaskflowNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskflowNavbar],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskflowNavbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
