import { Component, inject, Input, input, OnInit } from '@angular/core';
import { ButtonComponent } from '../../../ui-components/components/button/button.component';
import { NgbActiveModal, NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { NoRecordsImgComponent } from '../no-records-img/no-records-img.component';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { HttpService } from '../../services/http.service';
import {
  ADMIN_RECORDS_API_ROUTES,
  TAGS_API_ROUTES,
} from '../../constants/api-routes';
import { isEmpty } from '../../utils/app.utils';
import { finalize, map, switchMap, take } from 'rxjs';

@Component({
  selector: 'app-preview-img',
  imports: [
    ButtonComponent,
    NgbCarouselModule,
    NoRecordsImgComponent,
    PdfViewerModule,
  ],
  templateUrl: './preview-img.component.html',
  styleUrl: './preview-img.component.scss',
})
export class PreviewImgComponent implements OnInit {
  private activeModal = inject(NgbActiveModal);
  private domSanitizer = inject(DomSanitizer);
  private httpService = inject(HttpService);

  isPreviewLoading!: boolean;
  isLoading!: boolean;

  @Input() previewList!: { link: string; name: string; contentType: string }[];
  @Input() item!: any;

  ngOnInit(): void {
    if (this.item && !isEmpty(this.item)) this.getFiles();
  }

  getFiles() {
    this.isLoading = true;
    this.httpService
      .get<any[]>(TAGS_API_ROUTES.MAIN)
      .pipe(
        take(1),
        switchMap((tags: any[]) =>
          this.httpService
            .get<any[]>(
              ADMIN_RECORDS_API_ROUTES.RECORDS_ATTACHMENTS(this.item.uuid)
            )
            .pipe(
              map((files: any[]) =>
                files.map((file) => {
                  const matchedTag = tags.find(
                    (tag) => tag.uuid === file.tagUuid
                  );
                  return {
                    link: file.url,
                    name: matchedTag ? matchedTag.tagName : file.fileName,
                    contentType: file.fileType,
                  };
                })
              )
            )
        ),
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe({
        next: (previewList) => {
          this.previewList = previewList;
        },
      });
  }

  closeModal() {
    this.activeModal.close();
  }

  isImage(type: string): boolean {
    return type.startsWith('image/');
  }

  isVideo(type: string): boolean {
    return type.startsWith('video/');
  }

  isPdf(type: string): boolean {
    return type === 'application/pdf';
  }

  sanitizeUrl(url: string): SafeResourceUrl {
    return this.domSanitizer.bypassSecurityTrustResourceUrl(url);
  }

  showNav() {
    return this.previewList && this.previewList.length > 1;
  }

  showSpinner(val: boolean) {
    this.isPreviewLoading = val;
  }
}
