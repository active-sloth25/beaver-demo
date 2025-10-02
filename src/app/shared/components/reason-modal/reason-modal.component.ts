import { Component, inject, Input, OnInit } from '@angular/core';
import { FormGroup, FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ButtonComponent } from '../../../ui-components/components/button/button.component';
import { TextEditorComponent } from '../../../ui-components/components/text-editor/text-editor.component';
import { HttpService } from '../../services/http.service';
import { ADMIN_RECORDS_API_ROUTES } from '../../constants/api-routes';
import { finalize, take } from 'rxjs';
import { MODAL_ACTIONS } from '../../constants/app.constants';

@Component({
  selector: 'app-reason-modal',
  imports: [ButtonComponent, TextEditorComponent, FormsModule],
  templateUrl: './reason-modal.component.html',
  styleUrl: './reason-modal.component.scss',
})
export class ReasonModalComponent {
  private activeModal = inject(NgbActiveModal);
  private httpService = inject(HttpService);

  @Input() title!: string;
  @Input() itemId!: string;
  @Input() actionStatus!: string;
  reasonMessage!: string;
  isLoading!: boolean;

  onSubmit() {
    const payload = [
      {
        recordUuid: this.itemId,
        status: this.actionStatus,
        reason: this.reasonMessage,
      },
    ];

    this.isLoading = true;
    this.httpService
      .patch(ADMIN_RECORDS_API_ROUTES.UPDATE_STATUS, payload)
      .pipe(
        take(1),
        finalize(() => (this.isLoading = false))
      )
      .subscribe({
        next: (res) => {
          this.activeModal.close(MODAL_ACTIONS.CONFIRM);
        },
      });
  }

  closeModal() {
    this.activeModal.close();
  }
}
