import { Component, input, output } from '@angular/core';
import { ButtonComponent } from '../../../../ui-components/components/button/button.component';

@Component({
  selector: 'app-file-upload-listing',
  imports: [ButtonComponent],
  templateUrl: './file-upload-listing.component.html',
  styleUrl: './file-upload-listing.component.scss',
})
export class FileUploadListingComponent {
  selectedFiles =
    input<{ file: File; isUploading: boolean; isUploadComplete: boolean }[]>();
  deleteRowAttachment = output<number>();

  deleteRow(index: number) {
    this.deleteRowAttachment.emit(index);
  }
}
