import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskflowFooter } from './taskflow-footer';

describe('TaskflowFooter', () => {
  let component: TaskflowFooter;
  let fixture: ComponentFixture<TaskflowFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskflowFooter],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskflowFooter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
