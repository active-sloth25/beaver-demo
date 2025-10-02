import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileUploadListingComponent } from './file-upload-listing.component';

describe('FileUploadListingComponent', () => {
  let component: FileUploadListingComponent;
  let fixture: ComponentFixture<FileUploadListingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FileUploadListingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FileUploadListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
