import { Component, inject, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ButtonComponent } from '../../../ui-components/components/button/button.component';
import { TextEditorComponent } from '../../../ui-components/components/text-editor/text-editor.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-preview-reason-modal',
  imports: [ButtonComponent, TextEditorComponent, FormsModule],
  templateUrl: './preview-reason-modal.component.html',
  styleUrl: './preview-reason-modal.component.scss',
})
export class PreviewReasonModalComponent {
  private activeModal = inject(NgbActiveModal);

  @Input() reasonText!: any;

  closeModal() {
    this.activeModal.close();
  }
}
