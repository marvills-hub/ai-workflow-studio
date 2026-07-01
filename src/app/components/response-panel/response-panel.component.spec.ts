import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResponsePanelComponent } from './response-panel.component';

describe('ResponsePanelComponent', () => {
  let component: ResponsePanelComponent;
  let fixture: ComponentFixture<ResponsePanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResponsePanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResponsePanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
