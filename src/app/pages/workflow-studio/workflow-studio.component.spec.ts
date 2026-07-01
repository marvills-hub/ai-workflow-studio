import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkflowStudioComponent } from './workflow-studio.component';

describe('WorkflowStudioComponent', () => {
  let component: WorkflowStudioComponent;
  let fixture: ComponentFixture<WorkflowStudioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkflowStudioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkflowStudioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
