import {
  Component,
  ElementRef,
  EventEmitter,
  inject,
  Inject,
  Input,
  OnInit,
  Output,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { Book } from '../data';
import { BookListComponent } from '../book-list/book-list.component';
import { Data } from '../../data.service';
import {
  DomSanitizer,
  SafeResourceUrl,
  SafeUrl,
} from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { map, Observable, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ConfirmationModalComponent } from '../confirmation-modal/confirmation-modal.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit {
  public avatarURL = '../../assets/735975.png';
  public imageData = inject(Data);
  public pdfURL: SafeResourceUrl | null = null;
  public mydata = inject(Data);

  public httpClient = inject(HttpClient);

  @Input() data: Book;
  @ViewChild('viewDocumentFrame') viewDocumentFrame: ElementRef;
  @Output() onDeleteSuccess = new EventEmitter<void>();
  constructor(
    public sanitizer: DomSanitizer,
    public router: Router,
    public activeModal: NgbActiveModal,
    public modalService: NgbModal,
    public toastr: ToastrService,
    public myPeview: NgbModal
  ) {}

  ngOnInit(): void {
    // console.log('ddddddddd', this.data);
  }
  getSafeUrl(url: any): SafeUrl {
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }

  previewPDF(viewDocumentFrame: TemplateRef<any>, bookName: string) {
    this.mydata.fetchPDF(bookName).subscribe({
      next: (url) => {
        console.log(url);
        this.modalService.open(viewDocumentFrame, {
          // backdrop: 'static',
          // keyboard: false,
        });
        this.pdfURL = url;
        console.log(this.pdfURL)
        this.activeModal.close();
      },
      error: (err) => {
        this.toastr.error(err.message, 'Internal Error', {
          positionClass: 'toast-top-center',
        });
        this.modalService.dismissAll();
      },
    });
  }

  deleteCurrentBook(id: string) {
    const modalRef = this.modalService.open(ConfirmationModalComponent, {
      backdrop: 'static',
      keyboard: false,
    });
    modalRef.componentInstance.title = 'Confirmation';
    modalRef.componentInstance.message =
      'Are you sure you want to delete this?';
    modalRef.result.then(
      (res) => {
        if (res) {
          this.mydata.deleteOneBook(id).subscribe({
            next: (value) => {
              this.toastr.success(value.message, 'Success', {
                positionClass: 'toast-bottom-center',
              });

              this.onDeleteSuccess.emit();
            },
            error: (err) => {
              this.toastr.error(err.message, 'Success', {
                positionClass: 'toast-bottom-center',
              });
            },
          });
          this.modalService.dismissAll();
          this.router.navigate(['']);
        }
      },
      (reason) => {
        console.log('rason', reason);
      }
    );
  }
  update(id: string) {
    this.router.navigate(['update-book'], { queryParams: { id } });
    this.modalService.dismissAll();
  }
}
