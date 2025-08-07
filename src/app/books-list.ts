import { inject, OnInit } from '@angular/core';
import { ListingComponent } from './listing/listing.component';
import { Data } from '../data.service';
import { book } from './data';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

class BookList extends ListingComponent implements OnInit {
  public data = inject(Data);

  public booksData!: book[];
  constructor(
    private modalService: NgbModal,
    public sanitizer: DomSanitizer,
    public router: Router,
    public toastr: ToastrService
  ) {
    super();
  }
  ngOnInit(): void {
    this.callMethod();
  }

  callMethod() {
    console.log('we are here');
    this.setRows('omar' );
  }

  retreiveBooks(): void {
    setTimeout(() => {
      this.data.getBooksData().subscribe({
        next: (res) => {
          this.booksData = res;
          console.log('rowwwwws');
          this.callMethod();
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
}
