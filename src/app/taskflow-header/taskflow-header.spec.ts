import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskflowHeader } from './taskflow-header';

describe('TaskflowHeader', () => {
  let component: TaskflowHeader;
  let fixture: ComponentFixture<TaskflowHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskflowHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskflowHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
