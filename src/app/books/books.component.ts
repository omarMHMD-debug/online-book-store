import { Component, inject, OnInit } from '@angular/core';
import { ListingComponent } from '../listing/listing.component';
import { Data } from '../../data.service';
import { Book } from '../data';
import { DomSanitizer } from '@angular/platform-browser';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';

type Columns = {
  id: string;
  title: string;
  bookImageName: string;
  numOfCopies: string;
  ISBN: string;
  author: string;
  publisher: string;
  summary: string;
  uuid: string;
  category: string;
  bookFileName: string;
  createdAt: string;
  updatedAt: string;
};
@Component({
  selector: 'app-books',
  templateUrl: '../listing/listing.component.html',
  template: '',
  styleUrl: './books.component.css',
})
export class BooksComponent extends ListingComponent<Book> implements OnInit {
  public str: String[] = [];
  public booksInjecttion = inject(Data);

  public columns: any[] = [];
  public books: Book[] = [];
  public entity:string='Book'

  constructor(public sanitizer: DomSanitizer, public modalWind:NgbModal, public router:Router) {
    super(modalWind,router);
    this.str = ['one', 'two', 'three'];

    // this.getBooksList();
  }
  ngOnInit(): void {
    //it is good instead of the constructor to make
    setTimeout(() => {
      this.getBooksList();
    }, 500);
  }

  getBooksList() {
    this.booksInjecttion.getBooksData().subscribe({
      next: (data) => {
        this.books = data;
        this.columns = Object.keys(this.books[0]).map((key) => {
          if (key != 'imageName') {
            return {
              prop: key,
              name: key.toUpperCase(),
            };
          } else {
            return {
              prop: key,
              name: key.toUpperCase(),
              cellTemplate: this.imgTpl,
            };
          }
        });
        for (let i = 0; i < this.books.length; i++) {
          let imageUrl = this.books[i].imageName
            ? this.booksInjecttion.imageURL + this.books[i].imageName
            : this.booksInjecttion.bookAvatar;
          this.books[i].imageName = `${imageUrl}`;
        }
        this.sendData(this.books, this.columns);
      },
      error: (err) => console.log(err),
    });
  }
}
