import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, OnInit } from '@angular/core';
import { catchError, map, Observable, tap, throwError } from 'rxjs';
import { Book, bookFile, bulkUsers } from './app/data';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { messages } from './configuration';
import { ActivatedRoute } from '@angular/router';
@Injectable({
  providedIn: 'root',
})
export class Data implements OnInit {
  public httpClient = inject(HttpClient);

  public booksData: Book[] = [];
  public imageURL = 'http://localhost:4000/images/';
  public userAvatar = '../../assets/user.png';
  public bookAvatar = '../../assets/735975.png';
  public uuid: string;

  constructor(public sanitizer: DomSanitizer, public route: ActivatedRoute) {}

  ngOnInit(): void {}
  get getUserRole(): string {
    return localStorage.getItem('role');
  }

  getBooksData(): Observable<any> {
    return this.httpClient.get<any>(`${messages.url}/books`);
  }

  deleteOneBook(uuid: string): Observable<any> {
    return this.httpClient.delete<string>(`${messages.url}/book/${uuid}`);
  }
  adddBook(book: FormData): any {
    book.forEach((value, key) => {
      console.log(key, '', value);
    });
    console.log('fdfdfdfd', book);
    return this.httpClient.post(`${messages.url}/book`, book);
  }
  getBookById(id: string): Observable<bookFile> {
    return this.httpClient.get<any>(`${messages.url}/book/${id}`);
  }
  updateBook(book: FormData, id: string): any {
    book.forEach((value, key) => {
      console.log(value, '', key);
    });
    return this.httpClient.patch(
      `${messages.url}/book/update-book/${id}`,
      book
    );
  }
  fetchPDF(bookName: string): Observable<SafeResourceUrl> {
    let url: string;
    return this.httpClient
      .get<any>(`${messages.url}/book/details/${bookName}`, {
        responseType: 'blob' as 'json',
      })
      .pipe(
        map((blob) => {
          const url = URL.createObjectURL(blob);
          return this.sanitizer.bypassSecurityTrustResourceUrl(url);
        })
      );
  }
  addNewUser(user: FormData): Observable<any> {
    console.log('Sending user data:', user);
    user.forEach((value, key) => {
      console.log(value, ' ', key);
    });
    return this.httpClient
      .post<any>(`${messages.url}/users/add-new-user`, user)
      .pipe(catchError(this.handleError));
  }
  addBulkUploadUsers(users:bulkUsers):Observable<any>
  {
    return this.httpClient.post<any>(`${messages.url}/users/username/bulk-upload`,users);
  }
  getUsers(): Observable<any> {
    return this.httpClient.get<any>(`${messages.url}/users`);
  }

  deleteUser(uuid: string) {
    return this.httpClient.delete(`${messages.url}/users/delete-user/${uuid}`);
  }

  getUserById(uuid: string): Observable<any> {
    return this.httpClient.get(`${messages.url}/users/user-by-id/${uuid}`);
  }

  updateUser(user: FormData): Observable<any> {
    const uuid = user.get('uuid');

    return this.httpClient.patch<any>(
      `${messages.url}/users/update-user/${uuid}`,
      user
    );
  }
  login(user: any) {
    return this.httpClient.post<any>(`${messages.url}/login`, user);
  }
  changeUserRoleStatus(uuid: string): Observable<any> {
    console.log(uuid);
    return this.httpClient.patch<any>(`${messages.url}/users/user-status`, {
      uuid,
    });
  }
  getUserData()
  {
    return this.httpClient.get(`${messages.url}/users/get-users-data`,{responseType:'blob'})
  }

  private handleError(error: HttpErrorResponse) {
    // Log the error to the console
    console.error('An error occurred:', error.error.message || error.message);

    // Pass the error message to be used in the frontend
    return throwError(
      () =>
        new Error(
          error.error.message || 'Something went wrong; please try again later.'
        )
    );
  }
}
