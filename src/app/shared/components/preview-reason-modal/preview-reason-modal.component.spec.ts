import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewReasonModalComponent } from './preview-reason-modal.component';

describe('PreviewReasonModalComponent', () => {
  let component: PreviewReasonModalComponent;
  let fixture: ComponentFixture<PreviewReasonModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreviewReasonModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreviewReasonModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
