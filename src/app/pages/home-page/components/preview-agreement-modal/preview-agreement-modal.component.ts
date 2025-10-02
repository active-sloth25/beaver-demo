import { Component, inject, Input, OnInit } from '@angular/core';
import { ButtonComponent } from '../../../../ui-components/components/button/button.component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { finalize, take } from 'rxjs';
import { HttpService } from '../../../../shared/services/http.service';

@Component({
  selector: 'app-preview-agreement-modal',
  imports: [ButtonComponent],
  templateUrl: './preview-agreement-modal.component.html',
  styleUrl: './preview-agreement-modal.component.scss',
})
export class PreviewAgreementModalComponent implements OnInit {
  private httpService = inject(HttpService);
  private activeModal = inject(NgbActiveModal);
  @Input() recordDetails!: any;
  logoSrc!: string;
  isDownloading!: boolean;

  ngOnInit(): void {
    this.logoSrc =
      'https://sha-properties.s3.eu-north-1.amazonaws.com/logos/kg-logo-1.png';
  }

  closeModal() {
    this.activeModal.close();
  }

  downloadAgreement() {
    this.isDownloading = true;
    const url = `broker-agreement-pdf`; // Ensure you're passing propertyName as well
    this.httpService
      .postBlob(url, this.recordDetails)
      .pipe(
        take(1),
        finalize(() => (this.isDownloading = false))
      )
      .subscribe({
        next: (blob) => {
          const fileName = `Agency-Agreement.pdf`;

          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = blobUrl;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(blobUrl);
        },
        error: (error) => {
          console.error('Error downloading PDF:', error);
        },
      });
  }
}
