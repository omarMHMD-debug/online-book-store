import { Component, inject } from '@angular/core';
import { Data } from '../../data.service';
import { Book } from '../data';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { DetailsComponent } from '../details/details.component';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { ListingComponent } from '../listing/listing.component';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css',
})
export class BookListComponent{
  public data = inject(Data);

  public books!: Book[];
  constructor(
    private modalService: NgbModal,
    public sanitizer: DomSanitizer,
    public router: Router,
    public toastr: ToastrService
  ) {
  }
  public avatarURL = '../../assets/735975.png';
  public openComponent = false;
  ngOnInit() {
    this.retreiveBooks();
  }

  retreiveBooks(): void {
    setTimeout(() => {
      this.data.getBooksData().subscribe({
        next: (res) => {
          // this.rows = res;
          // console.log('rowwwwws',this.rows)
          // this.updateDisplayedRows()
        },
        error: (err) => {
          console.log(err);
          this.toastr.error(err.message, 'Internal Error', {
            positionClass: 'toast-top-center',
          });
        },
      });
    }, 500);
  }

  getSafeUrl(url: any): SafeUrl {
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }

  open(data: Book) {
    const modalRef = this.modalService.open(DetailsComponent);
    modalRef.componentInstance.data = data;
    modalRef.componentInstance.onDeleteSuccess.subscribe(() => {
      this.retreiveBooks();
    });
  }
}
