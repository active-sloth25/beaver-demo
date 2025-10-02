import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ButtonComponent } from '../../../../ui-components/components/button/button.component';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MAX_NAME_LENGTH,
  MODAL_ACTIONS,
  PHONE_REGEX,
  RECORD_KEY_TYPES,
  RECORD_STATUSES_BE,
  RECORD_TYPES,
  USER_ROLE,
  USER_ROLES,
} from '../../../../shared/constants/app.constants';
import { InputComponent } from '../../../../ui-components/components/input/input.component';
import { HttpService } from '../../../../shared/services/http.service';
import {
  ADMIN_API_ROUTES,
  ADMIN_RECORDS_API_ROUTES,
  RECORDS_API_ROUTES,
  TAGS_API_ROUTES,
} from '../../../../shared/constants/api-routes';
import { finalize, map, of, switchMap, take } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { isEmpty } from '../../../../shared/utils/app.utils';
import { JsonPipe } from '@angular/common';
import { FileUploadComponent } from '../../../../ui-components/components/file-upload/file-upload.component';
import {
  HOME_PAGE_UI_ROUTES,
  MAIN_APP_UI_ROUTES,
} from '../../../../shared/constants/ui-routes';
import { TableSkeletonComponent } from '../../../../ui-components/components/table-skeleton/table-skeleton.component';
import { ToastMessageService } from '../../../../shared/services/toast-message.service';
import { getItem } from '../../../../shared/utils/persistent-storage.utils';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ConfirmationModalComponent } from '../../../../ui-components/components/confirmation-modal/confirmation-modal.component';
import { PreviewImgComponent } from '../../../../shared/components/preview-img/preview-img.component';
import { BadgeComponent } from '../../../../ui-components/components/badge/badge.component';
import { TransformFilterPipe } from '../../pipes/transform-filter.pipe';
import { DownloadFolderService } from '../../services/download-folder.service';
import { PreviewAgreementModalComponent } from '../preview-agreement-modal/preview-agreement-modal.component';

@Component({
  selector: 'app-new-record',
  imports: [
    ButtonComponent,
    ReactiveFormsModule,
    InputComponent,
    // JsonPipe,
    FileUploadComponent,
    TableSkeletonComponent,
    BadgeComponent,
    TransformFilterPipe,
  ],
  templateUrl: './new-record.component.html',
  styleUrl: './new-record.component.scss',
})
export class NewRecordComponent implements OnInit, OnDestroy {
  private httpService = inject(HttpService);
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private toastMessageService = inject(ToastMessageService);
  private downloadFolderService = inject(DownloadFolderService);
  private modalService = inject(NgbModal);

  recordForm!: FormGroup;
  isLoading!: boolean;
  recordType!: string;
  recordId!: string;
  additionalDocs!: any[];
  isLoadingReqDocs!: boolean;
  recordDetails!: any;
  selectedFiles: {
    file: File;
    isUploading: boolean;
    isUploadComplete: boolean;
    isAlreadyUploaded?: boolean;
    fileDetails?: any;
    isDeleting?: boolean;
    isLoading?: boolean;
  }[] = [];
  userRole!: string;
  isEdit!: boolean;
  brokerCompany!: string;

  RECORD_TYPES = RECORD_TYPES;
  USER_ROLES = USER_ROLES;

  ngOnInit(): void {
    this.userRole = getItem(USER_ROLE);
    this.activatedRoute.queryParams.subscribe({
      next: (res: any) => {
        this.recordType = res?.type;
        this.initForm();
        this.recordId = res?.id;
        if (
          !this.recordId &&
          this.recordType === RECORD_TYPES.REGISTRATION_DOCUMENTS
        ) {
          this.getRequiredDocList();
        }
        if (this.recordId) {
          this.isEdit = true;
          this.fetchRecordById();
          this.fetchFilesDetailsById();
        }
      },
    });
  }

  fetchRecordById() {
    let url =
      this.userRole === USER_ROLES.USER
        ? RECORDS_API_ROUTES.MAIN
        : ADMIN_RECORDS_API_ROUTES.MAIN;

    const queryParams =
      this.userRole === USER_ROLES.USER
        ? { uuid: this.recordId }
        : { searchKey: this.recordId };

    this.httpService.get(url, queryParams).subscribe({
      next: (res: any) => {
        if (res && res.length) {
          this.recordDetails = res.at(0);
          this.brokerCompany = this.recordDetails?.companyName;
          this.updateFormContorls();
        }
      },
    });
  }

  fetchFilesDetailsById() {
    this.isLoadingReqDocs = true;
    let url =
      this.userRole === USER_ROLES.USER
        ? RECORDS_API_ROUTES.RECORDS_ATTACHMENTS(this.recordId)
        : ADMIN_RECORDS_API_ROUTES.RECORDS_ATTACHMENTS(this.recordId);
    this.httpService
      .get<any[]>(TAGS_API_ROUTES.MAIN)
      .pipe(
        take(1),
        map((res) =>
          res.sort((a, b) => Number(b.required) - Number(a.required))
        ),
        switchMap((sortedTags) =>
          this.httpService
            .get(url)
            .pipe(map((attachments) => ({ sortedTags, attachments })))
        ),
        finalize(() => (this.isLoadingReqDocs = false))
      )
      .subscribe({
        next: ({ sortedTags, attachments }: any) => {
          const tagUuids = sortedTags.map((tag: any) => tag.uuid);

          const matchedAttachments = attachments.filter((file: any) =>
            tagUuids.includes(file.tagUuid)
          );

          const unmatchedAttachments = attachments
            .filter((file: any) => !tagUuids.includes(file.tagUuid))
            .map((el: any) => ({
              file: { name: el.fileName },
              isUploading: false,
              isUploadComplete: false,
              fileDetails: el,
              isAlreadyUploaded: true,
              isDownloading: false,
            }));

          // Create form controls for matched attachments
          sortedTags.forEach((doc: any) => {
            const uploaded = matchedAttachments.find(
              (file: any) => file.tagUuid === doc.uuid
            );
            // debugger;
            const control = new FormGroup({
              uuid: new FormControl(uploaded ? uploaded.uuid : null),
              tagName: new FormControl(doc.tagName),
              isRequired: new FormControl(doc.required),
              file: new FormControl(
                uploaded ? { name: uploaded?.fileName } : null,
                doc.required ? Validators.required : []
              ),
              isAlreadyUploaded: new FormControl(uploaded ? true : false),
              isDeleting: new FormControl(false),
              tagUuid: new FormControl(doc.uuid),
              fileDetails: new FormControl(uploaded),
              isDownloading: new FormControl(false),
            });

            this.filesFormArray.push(control);
          });

          // Save unmatched ones
          this.selectedFiles = unmatchedAttachments;
        },
      });
  }

  updateFormContorls() {
    this.recordForm.patchValue({
      name: this.getValueForControl('name'),
      category: this.getValueForControl('category'),
      description: this.getValueForControl('description'),
      mobileNumber: this.getValueForControl('mobileNumber'),
      telephone: this.getValueForControl('telephone'),
      email: this.getValueForControl('email'),
      brokerName: this.getValueForControl('brokerName'),
      brokerNumber: this.getValueForControl('brokerNumber'),
      address: this.getValueForControl('address'),
      // files: new FormArray([]),
    });
  }

  initForm() {
    this.recordForm = new FormGroup({
      name: new FormControl(null),
      category: new FormControl(RECORD_KEY_TYPES[this.recordType]),
      description: new FormControl(null, [Validators.required]),
      mobileNumber: new FormControl(null, [
        Validators.required,
        Validators.pattern(PHONE_REGEX),
      ]),
      telephone: new FormControl(null, [
        Validators.required,
        Validators.pattern(PHONE_REGEX),
      ]),
      email: new FormControl(null, [Validators.required, Validators.email]),
      brokerName: new FormControl(null, [
        Validators.required,
        Validators.maxLength(MAX_NAME_LENGTH),
      ]),
      brokerNumber: new FormControl(null, [Validators.required]),
      address: new FormControl(null, [Validators.required]),
      files: new FormArray([]),
    });
  }

  makeRecordViewOnly(): boolean {
    const status = this.recordDetails?.status;

    if (this.isEdit) {
      switch (status) {
        case RECORD_STATUSES_BE.PENDING_APPROVAL:
        case RECORD_STATUSES_BE.NEEDS_CORRECTION:
        case RECORD_STATUSES_BE.NEEDS_CORRECTION_LEVEL_1:
        case RECORD_STATUSES_BE.NEEDS_CORRECTION_LEVEL_2:
          return false;
        default:
          return true;
      }
    }

    return false;
  }

  isAdminRole() {
    return (
      this.userRole === USER_ROLES.ADMIN_ONE ||
      this.userRole === USER_ROLES.ADMIN_TWO
    );
  }

  getStatusClass(category: string) {
    switch (category) {
      case RECORD_STATUSES_BE.PENDING_APPROVAL:
        return 'badge-dark';
      case RECORD_STATUSES_BE.APPROVED:
      case RECORD_STATUSES_BE.APPROVED_LEVEL_1:
      case RECORD_STATUSES_BE.APPROVED_LEVEL_2:
        return 'badge-success';
      case RECORD_STATUSES_BE.REJECTED:
      case RECORD_STATUSES_BE.REJECTED_LEVEL_1:
      case RECORD_STATUSES_BE.REJECTED_LEVEL_2:
        return 'badge-cultivation';
      case RECORD_STATUSES_BE.NEEDS_CORRECTION:
      case RECORD_STATUSES_BE.NEEDS_CORRECTION_LEVEL_1:
      case RECORD_STATUSES_BE.NEEDS_CORRECTION_LEVEL_2:
        return 'badge-inApproval';
      default:
        return 'badge-dark';
    }
  }

  getValueForControl(key: string) {
    return this.recordDetails && this.recordDetails[key] !== undefined
      ? this.recordDetails[key]
      : null;
  }

  get filesFormArray(): FormArray {
    return this.recordForm.get('files') as FormArray;
  }

  getRequiredDocList() {
    this.isLoadingReqDocs = true;
    this.httpService
      .get<any[]>(TAGS_API_ROUTES.MAIN)
      .pipe(
        take(1),
        map((res: any[]) =>
          res.sort((a, b) => Number(b.required) - Number(a.required))
        ),
        finalize(() => (this.isLoadingReqDocs = false))
      )
      .subscribe({
        next: (res) => {
          const requiredFiles: any = res;
          requiredFiles.forEach((doc: any) => {
            const control = new FormGroup({
              uuid: new FormControl(doc.uuid),
              tagName: new FormControl(doc.tagName),
              isRequired: new FormControl(doc.required),
              file: new FormControl(
                null,
                doc.required ? Validators.required : []
              ),
            });

            this.filesFormArray.push(control);
          });
        },
      });
  }

  getFormControl(control: string) {
    return this.recordForm.controls[control] as FormControl;
  }

  onFileSelect(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      const file = input.files[0];
      this.filesFormArray.at(index).get('file')?.setValue(file);
      this.filesFormArray.at(index).get('file')?.markAsTouched();
    }
  }

  navigateToListing() {
    this.router.navigate([
      `${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    ]);
  }

  preparePayload(): FormData {
    const formData = new FormData();

    const formValues = { ...this.recordForm.value };
    delete formValues.files;

    const jsonBlob = new Blob([JSON.stringify(formValues)], {
      type: 'application/json',
    });
    formData.append('recordRequest', jsonBlob);

    this.filesFormArray.controls.forEach((control, index) => {
      const uuid = control.get('uuid')?.value;
      const file = control.get('file')?.value;

      if (file instanceof File) {
        formData.append(`files[${index}][tagUuid]`, uuid || '');
        formData.append(`files[${index}][file]`, file);
      }
    });

    this.selectedFiles?.forEach((fileObj, index) => {
      if (fileObj.file instanceof File) {
        const baseIndex = this.filesFormArray.length + index;
        formData.append(`files[${baseIndex}][tagUuid]`, '');
        formData.append(`files[${baseIndex}][file]`, fileObj.file);
      }
    });

    return formData;
  }

  onFilesSelecting(fileList: FileList) {
    const incomingFiles = Array.from(fileList).map((file) => ({
      file,
      isUploading: false,
      isUploadComplete: false,
    }));
    const currentFiles = this.selectedFiles;

    this.selectedFiles = [...currentFiles, ...incomingFiles];
  }

  deleteRowAttachment(index: number, isAlreadyUploaded?: boolean) {
    if (!isAlreadyUploaded) {
      this.selectedFiles.splice(index, 1);
    } else {
      const modalElement = document.activeElement as HTMLElement;
      modalElement.blur();
      const modal = this.modalService.open(ConfirmationModalComponent);
      modal.componentInstance.modalLabel = `Are you sure you want to delete attachment?`;

      modal.closed.subscribe({
        next: (res) => {
          if (res === MODAL_ACTIONS.CONFIRM) {
            let selectedFile = this.selectedFiles.at(index);
            if (selectedFile) {
              const { uuid: fileId } = selectedFile?.fileDetails;
              selectedFile.isUploading = true;
              this.deleteAttachment(fileId)
                .pipe(
                  take(1),
                  finalize(() => (selectedFile.isUploading = false))
                )
                .subscribe({
                  next: (res) => {
                    this.selectedFiles.splice(index, 1);
                  },
                });
            }
          }
        },
      });
    }
  }

  downloadFile(fileDetails?: any) {
    if (fileDetails?.url && fileDetails.fileName) {
      fileDetails.isDownloading = true;
      this.downloadFolderService
        .downloadSingleFile({
          link: fileDetails.url,
          name: fileDetails.fileName,
        })
        .pipe(
          take(1),
          finalize(() => (fileDetails.isDownloading = false))
        )
        .subscribe({
          next: (res) => {
            this.toastMessageService.showSuccessToastMessage(
              'File has been downloaded successfully'
            );
          },
        });
    } else {
      this.toastMessageService.showErrorToastMessage(
        "Can't download. File is corrupted!"
      );
    }
  }

  removeRequiredDoc(fileIndex: number, isAlreadyUploaded?: boolean) {
    if (!isAlreadyUploaded) {
      const control = this.filesFormArray.at(fileIndex);
      control.get('file')?.setValue(null);
      control.get('file')?.markAsTouched();
      control.get('file')?.updateValueAndValidity();
    } else {
      const modalElement = document.activeElement as HTMLElement;
      modalElement.blur();
      const modal = this.modalService.open(ConfirmationModalComponent);
      modal.componentInstance.modalLabel = `Are you sure you want to delete attachment?`;

      modal.closed.subscribe({
        next: (res) => {
          if (res === MODAL_ACTIONS.CONFIRM) {
            const control = this.filesFormArray.at(fileIndex);
            const { uuid: fileId } = this.filesFormArray
              .at(fileIndex)
              .getRawValue();

            control.get('isDeleting')?.setValue(true);
            this.deleteAttachment(fileId)
              .pipe(
                take(1),
                finalize(() => control.get('isDeleting')?.setValue(false))
              )
              .subscribe({
                next: (res) => {
                  control.get('file')?.setValue(null);
                  control.get('uuid')?.setValue(null);
                  control.get('isAlreadyUploaded')?.setValue(false);
                },
              });
          }
        },
      });
    }
  }

  downloadRequiredFile(fileIndex: number, fileDetails?: any) {
    const control = this.filesFormArray.at(fileIndex);
    control.get('isDownloading')?.setValue(true);
    this.downloadFolderService
      .downloadSingleFile({
        link: fileDetails.url,
        name: fileDetails.fileName,
      })
      .pipe(
        take(1),
        finalize(() => control.get('isDownloading')?.setValue(false))
      )
      .subscribe({
        next: (res) => {
          this.toastMessageService.showSuccessToastMessage(
            'File has been downloaded successfully'
          );
        },
      });
  }

  deleteAttachment(fileId: string) {
    return this.httpService.delete(
      ADMIN_RECORDS_API_ROUTES.DELETE_ATTACHMENT(this.recordId, fileId)
    );
  }

  previewFiles(item: any) {
    if (item?.fileDetails?.url) {
      const modalElement = document.activeElement as HTMLElement;
      modalElement.blur();
      const modal = this.modalService.open(PreviewImgComponent, { size: 'xl' });
      modal.componentInstance.previewList = [
        {
          link: item?.fileDetails?.url,
          name: item?.tagName ?? item.file?.name,
          contentType: item?.fileDetails?.fileType,
        },
      ];
    }
  }

  onSubmit() {
    if (this.isEdit) {
      this.editRecord();
    } else {
      this.createRecord();
    }
  }

  createRecord() {
    this.isLoading = true;
    const payload = this.preparePayload();
    this.httpService
      .post(RECORDS_API_ROUTES.MAIN, payload)
      .pipe(
        take(1),
        finalize(() => (this.isLoading = false))
      )
      .subscribe({
        next: (res) => {
          this.recordForm.reset();
          this.selectedFiles = [];
          this.toastMessageService.showSuccessToastMessage(
            'Record has been created successfully!'
          );
          this.router.navigate([
            `${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
          ]);
        },
      });
  }

  editRecord() {
    const payload = this.recordForm.getRawValue();
    const newRequiredDocs = payload?.files;
    delete payload.files;

    const hasFileInRequiredDocs = newRequiredDocs.some(
      (doc: any) => doc?.file instanceof File
    );
    const hasSelectedFiles = this.selectedFiles?.some(
      (f) => f?.file instanceof File
    );

    const hasNewFiles = hasFileInRequiredDocs || hasSelectedFiles;

    const formData = new FormData();
    if (hasNewFiles) {
      newRequiredDocs.forEach((control: any, index: number) => {
        const uuid = control?.tagUuid;
        const file = control?.file;

        if (file instanceof File) {
          formData.append(`files[${index}][tagUuid]`, uuid || '');
          formData.append(`files[${index}][file]`, file);
        }
      });

      this.selectedFiles?.forEach((fileObj, index) => {
        if (fileObj.file instanceof File) {
          const baseIndex = this.filesFormArray.length + index;
          formData.append(`files[${baseIndex}][tagUuid]`, '');
          formData.append(`files[${baseIndex}][file]`, fileObj.file);
        }
      });
    }

    this.isLoading = true;
    this.httpService
      .put(ADMIN_RECORDS_API_ROUTES.RECORDS_UPDATE(this.recordId), payload)
      .pipe(
        switchMap(() => {
          if (hasNewFiles) {
            return this.httpService.post(
              ADMIN_RECORDS_API_ROUTES.RECORDS_UPDATE_ATTACHMENTS(
                this.recordId
              ),
              formData
            );
          } else {
            return of(null);
          }
        }),
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe({
        next: (res) => {
          this.recordForm.reset();
          this.selectedFiles = [];
          this.toastMessageService.showSuccessToastMessage(
            'Record has been updated successfully!'
          );
          this.router.navigate([
            `${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
          ]);
        },
      });
  }

  previewAgencyAgreement() {
    const modal = this.modalService.open(PreviewAgreementModalComponent, {
      size: 'xl',
    });
    modal.componentInstance.recordDetails = {
      ...this.recordForm.getRawValue(),
      companyName: this.brokerCompany,
    };
  }

  ngOnDestroy(): void {
    // close modals
    this.modalService.dismissAll();
  }
}
