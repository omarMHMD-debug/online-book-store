import { Component, inject } from '@angular/core';
import { Data } from '../../data.service';
import { Book, bookFile } from '../data';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-update-book',
  templateUrl: './update-book.component.html',
  styleUrl: './update-book.component.css',
})
export class UpdateBookComponent {
  id!: string;
  public data = inject(Data);
  public bookUpdate!: bookFile;
  public formMode = 'update';

  constructor(public route: ActivatedRoute, public toastr: ToastrService) {
    this.bookUpdate = {
      uuid: '',
      title: '',
      ISBN: '',
      author: '',
      publisher: '',
      coverImageFile: null,
      summary: '',
    };
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.id = params['id'];
      this.data.getBookById(this.id).subscribe({
        next: (res) => {
          this.bookUpdate = res;
        },
        error: (err) => {
          this.toastr.error(err.error, 'Error', {
            positionClass: 'toast-top-center',
          });
          console.log('there is error during bringing data', err);
        },
      });
    });
  }

  get getBookById() {
    return this.bookUpdate;
  }
  onUpdate(event: FormData) {
    console.log(this.id);
    console.log('from the updated componented', event);
    this.data.updateBook(event, this.id).subscribe({
      next: (res) => {
        this.data.booksData = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
