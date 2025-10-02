import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewAgreementModalComponent } from './preview-agreement-modal.component';

describe('PreviewAgreementModalComponent', () => {
  let component: PreviewAgreementModalComponent;
  let fixture: ComponentFixture<PreviewAgreementModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreviewAgreementModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreviewAgreementModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
