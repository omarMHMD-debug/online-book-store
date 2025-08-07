import {
  ChangeDetectorRef,
  Component,
  inject,
  OnChanges,
  OnInit,
  ViewEncapsulation,
} from '@angular/core';
import { Book } from '../data';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Data } from '../../data.service';
import { ConfirmationModalComponent } from '../confirmation-modal/confirmation-modal.component';
import { ToastrService } from 'ngx-toastr';
import { ListingComponent } from '../listing/listing.component';

@Component({
  selector: 'app-delete-update',
  // templateUrl: './delete-update.component.html',
  templateUrl: '../listing/listing.component.html',
  styleUrl: './delete-update.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class DeleteUpdateComponent
  extends ListingComponent<Book>
  implements OnInit
{
  public data = inject(Data);
  public books!: Book[];
  public avatarURL = '../../assets/735975.png';
  public entity:string='Book'

  constructor(
    public modalService: NgbModal,
    public router: Router,
    public sanitizer: DomSanitizer,
    public cdr: ChangeDetectorRef,
    public toastr: ToastrService,
  ) {
    super(modalService,router);
    // this.getBooks();
  }
  ngOnInit(): void {
    setTimeout(() => {
      this.getBooks();
    }, 500);
  }
  getBooks() {
    this.data.getBooksData().subscribe({
      next: (data) => {
        this.books = data;
        console.log('this', this.books);
        this.columns = Object.keys(this.books[0]).reduce((acc, key) => {
          if (key == 'imageName') {
            acc.push({
              prop: key,
              name: key.toUpperCase(),
              cellTemplate: this.imgTpl,
            });
          } else if (key == 'uuid') {
            acc.push({
              prop: key,
              name: 'UPDATED'.toUpperCase(),
              cellTemplate: this.update,
            });
            acc.push({
              prop: key,
              name: 'DELETE'.toUpperCase(),
              cellTemplate: this.deletee,
            });
          } else {
            acc.push({ prop: key, name: key.toUpperCase() });
          }
          return acc;
        }, []);

        for (let i = 0; i < this.books.length; i++) {
          let imageURL = this.books[i].imageName
            ? this.data.imageURL + this.books[i].imageName
            : this.data.bookAvatar;

          this.books[i].imageName = imageURL;

          this.books[i].delete = this.books[i].uuid;
        }
        this.sendData(this.books, this.columns);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  get mydata() {
    return this.books;
  }
  deleteBook2(uuid: string) {
    const modalRef = this.modalService.open(ConfirmationModalComponent, {
      backdrop: 'static',
      keyboard: false,
    });
    modalRef.componentInstance.title = 'Confirmation';
    modalRef.componentInstance.message = 'Are you sure you want to delete?';

    modalRef.result.then(
      (res) => {
        if (res) {
          this.data.deleteOneBook(uuid).subscribe({
            next: (res) => {
              this.getBooks();
              this.toastr.success(
                'Books has been deleted Sucessfully',
                'Success',
                { positionClass: 'toast-bottom-center' }
              );
            },
            error: (err) => {
              console.log('errrrrrrrrror', err.error.message);
            },
          });
        }
      },
      (reason) => {
        console.log('rrrrrreason', reason);
      }
    );
  }
  updateBook(id: string) {
    this.router.navigate(['update-book'], { queryParams: { id } });
  }
  getSafeUrl(url: any): SafeUrl {
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }
}
