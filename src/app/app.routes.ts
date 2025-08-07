import { Routes } from '@angular/router';
import { AddBookComponent } from './add-book/add-book.component';
import { DeleteUpdateComponent } from './delete-update/delete-update.component';
import { UpdateBookComponent } from './update-book/update-book.component';
import { BookListComponent } from './book-list/book-list.component';
import { DetailsComponent } from './details/details.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './auth.guard';
import { BooksComponent } from './books/books.component';
import { UserListComponent } from './user/user-list/user-list.component';
import { userss } from './app.users.routes';
import { UsersComponent } from './users/users.component';
import { ListingComponent } from './listing/listing.component';
export const routes: Routes = [
  {
    path: '',
    component: BooksComponent,
    canActivate: [authGuard],
  },

  {
    path: 'add-book',
    component: AddBookComponent,
    canActivate: [authGuard],
  },
  {
    path: 'book-list',
    component: DeleteUpdateComponent,
    canActivate: [authGuard],
  },
  {
    path: 'delete-update',
    component: DeleteUpdateComponent,
    canActivate: [authGuard],
  },
  {
    path: 'update-book',
    component: UpdateBookComponent,
    canActivate: [authGuard],
  },
  {
    path: 'parent/:uuid',
    component: DetailsComponent,
    canActivate: [authGuard],
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'users-list',
    component: UsersComponent,
  },
  //users list
  {
    path: 'users-list',
    loadChildren: () => import('./app.users.modules').then((m) => m.UserModule),
  },
];
