import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-confirmation-modal',
  templateUrl: './confirmation-modal.component.html',
  styleUrl: './confirmation-modal.component.css',
})
export class ConfirmationModalComponent {
  title!: string;
  message!: string;

  constructor(public activeModal: NgbActiveModal) {}

  closeWithYes() {
    this.activeModal.close('okay');
  }
  closeWithNo() {
    this.activeModal.dismiss('no');
  }
}
