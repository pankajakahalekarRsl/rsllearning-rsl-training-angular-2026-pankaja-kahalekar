import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskflowErrorPage } from './taskflow-error-page';

describe('TaskflowErrorPage', () => {
  let component: TaskflowErrorPage;
  let fixture: ComponentFixture<TaskflowErrorPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskflowErrorPage],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskflowErrorPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
