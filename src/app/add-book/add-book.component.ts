import { Component, inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Data } from '../../data.service';
import { Book, bookFile } from '../data';
import { v4 as uuidv4 } from 'uuid';
import { Router } from '@angular/router';
@Component({
  selector: 'app-add-book',
  templateUrl: './add-book.component.html',
  styleUrl: './add-book.component.css',
})
export class AddBookComponent {
  public data = inject(Data);
  public book!: Book;
  public formMode = 'add';
  public bookFile!: bookFile;
  public formReset: string = '';

  constructor(public toastr: ToastrService, public router: Router) {
    // this.bookFile = {
    //   uuid: '',
    //   title: '',
    //   ISBN: '',
    //   author: '',
    //   publisher: '',
    //   coverImageFile: null,
    //   summary: '',
    //   target:[],
    // };
  }

  onAdd(formData: FormData) {
    this.data.adddBook(formData).subscribe({
      next: (response) => {
        this.toastr.success(response.message, 'Success', {
          positionClass: 'toast-bottom-center',
        });
        this.formReset = 'reset';
        this.router.navigate(['']);
      },
      error: (err) => {
        this.toastr.error(err.error.message, 'Error', {
          positionClass: 'toast-top-center',
        });
      },
    });
  }
}
