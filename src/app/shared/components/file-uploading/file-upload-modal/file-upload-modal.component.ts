import { Component, inject, Input, OnInit } from '@angular/core';
import { FileUploadComponent } from '../../../../ui-components/components/file-upload/file-upload.component';
import { ButtonComponent } from '../../../../ui-components/components/button/button.component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FileUploadListingComponent } from '../file-upload-listing/file-upload-listing.component';
import {
  MAX_FILES_SELECTION_LIMIT,
  MODAL_ACTIONS,
  ROOT_FOLDER,
} from '../../../constants/app.constants';
import { HttpService } from '../../../services/http.service';
import { FILES_API_ROUTES } from '../../../constants/api-routes';
import { getItem } from '../../../utils/persistent-storage.utils';
import { catchError, of, finalize, forkJoin } from 'rxjs';
import { ToastMessageService } from '../../../services/toast-message.service';

@Component({
  selector: 'app-file-upload-modal',
  imports: [FileUploadComponent, ButtonComponent, FileUploadListingComponent],
  templateUrl: './file-upload-modal.component.html',
  styleUrl: './file-upload-modal.component.scss',
})
export class FileUploadModalComponent implements OnInit {
  private activeModal = inject(NgbActiveModal);
  private httpService = inject(HttpService);
  private toastMessageService = inject(ToastMessageService);

  @Input() folderId!: string;

  selectedFiles: {
    file: File;
    isUploading: boolean;
    isUploadComplete: boolean;
  }[] = [];
  maxFileSelectionErrorMessage!: string;
  isUploadingAll!: boolean;

  ngOnInit(): void {}

  closeModal() {
    this.activeModal.close();
  }

  onFilesSelecting(fileList: FileList) {
    this.maxFileSelectionErrorMessage = '';

    const incomingFiles = Array.from(fileList).map((file) => ({
      file,
      isUploading: false,
      isUploadComplete: false,
    }));
    const currentFiles = this.selectedFiles;

    const totalFiles = currentFiles.length + incomingFiles.length;

    if (totalFiles <= MAX_FILES_SELECTION_LIMIT) {
      this.selectedFiles = [...currentFiles, ...incomingFiles];
    } else {
      const allowedCount = MAX_FILES_SELECTION_LIMIT - currentFiles.length;
      const acceptedFiles = incomingFiles.slice(0, allowedCount);
      this.selectedFiles = [...currentFiles, ...acceptedFiles];

      this.maxFileSelectionErrorMessage = `You can select a maximum of ${MAX_FILES_SELECTION_LIMIT} files. Only the first ${allowedCount} file(s) from your selection were accepted.`;
    }
  }

  deleteRowAttachment(index: number) {
    this.selectedFiles.splice(index, 1);

    if (this.selectedFiles.length <= MAX_FILES_SELECTION_LIMIT) {
      this.maxFileSelectionErrorMessage = '';
    }
  }

  arrayToFileList(files: File[]): FileList {
    const dataTransfer = new DataTransfer();
    files.forEach((file) => dataTransfer.items.add(file));
    return dataTransfer.files;
  }

  uploadFiles() {
    if (!this.selectedFiles || this.selectedFiles.length === 0) return;

    const headerOptions: any = { responseType: 'blob' };
    this.isUploadingAll = true;

    const uploadRequests = this.selectedFiles.map((item, index) => {
      this.selectedFiles[index].isUploading = true;

      const formData = new FormData();
      formData.append('file', item.file);

      return this.httpService
        .fileUpload(
          FILES_API_ROUTES.FILE_UPLOAD(this.folderId),
          formData,
          headerOptions
        )
        .pipe(
          catchError((err) => {
            this.toastMessageService.showErrorToastMessage(
              `Error uploading ${item.file.name}`
            );
            return of(null); // Continue even if one fails
          }),
          finalize(() => {
            this.selectedFiles[index].isUploading = false;
            this.selectedFiles[index].isUploadComplete = true;
          })
        );
    });

    forkJoin(uploadRequests).subscribe({
      next: (results) => {
        this.toastMessageService.showSuccessToastMessage(
          'All uploads completed'
        );
      },
      complete: () => {
        this.isUploadingAll = false;
        this.selectedFiles = [];
        this.activeModal.close(MODAL_ACTIONS.CONFIRM);
      },
    });
  }
}
