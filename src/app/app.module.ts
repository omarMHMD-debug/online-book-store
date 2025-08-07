import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AddBookComponent } from './add-book/add-book.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { SharedFormComponent } from './shared-form/shared-form.component';
import { BookListComponent } from './book-list/book-list.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NgbModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { DeleteUpdateComponent } from './delete-update/delete-update.component';
import { ConfirmationModalComponent } from './confirmation-modal/confirmation-modal.component';
import { UpdateBookComponent } from './update-book/update-book.component';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { DetailsComponent } from './details/details.component';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { HeaderComponent } from './header/header.component';
import { FilterComponent } from './filter/filter.component';
import { FormlyBootstrapModule } from '@ngx-formly/bootstrap';
import { FormlyFieldFileComponent } from './formly-field-file/formly-field-file.component';
import { FormlyModule } from '@ngx-formly/core';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { LoginComponent } from './login/login.component';

import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { ListingComponent } from './listing/listing.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { BooksComponent } from './books/books.component';
import { UsersComponent } from './users/users.component';
import { WebcamModule } from 'ngx-webcam';

@NgModule({
  declarations: [
    AppComponent,
    AddBookComponent,
    SharedFormComponent,
    BookListComponent,
    DeleteUpdateComponent,
    ConfirmationModalComponent,
    UpdateBookComponent,
    DetailsComponent,
    HeaderComponent,
    FilterComponent,
    FormlyFieldFileComponent,
    LoginComponent,
    ListingComponent,
    BooksComponent,
    UsersComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot(),
    ReactiveFormsModule,
    NgbModule,
    MatIconModule,
    MatSelectModule,
    MatDialogModule,

    RouterModule.forRoot(routes),
    FormlyModule.forRoot(),
    FormlyBootstrapModule,
    NgMultiSelectDropDownModule.forRoot(),
    NgxDatatableModule,
    WebcamModule
  ],
  providers: [provideHttpClient(), provideAnimationsAsync()],
  bootstrap: [AppComponent],
})
export class AppModule {}
