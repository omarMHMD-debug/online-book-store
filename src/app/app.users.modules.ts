import { NgModule } from '@angular/core';
import { AddNewUserComponent } from './user/add-new-user/add-new-user.component';
import { UserFormComponent } from './user/user-form/user-form.component';
import { UserListComponent } from './user/user-list/user-list.component';
import { UpdateUserComponent } from './user/update-user/update-user.component';
import { CapitalizePipe } from './pipes/capitalize.pipe';
import { CommonModule } from '@angular/common';
import { FormlyModule } from '@ngx-formly/core';
import { FormlyFieldFileComponent } from './formly-field-file/formly-field-file.component';
import { GenderRadioComponent } from './gender-radio/gender-radio.component';
import { FormlyBootstrapModule } from '@ngx-formly/bootstrap';
import { ReactiveFormsModule } from '@angular/forms';
import {RouterModule } from '@angular/router';
import { userss } from './app.users.routes';
import { HidElementDirective } from './directives/hid-element.directive';
import { ActiveDeactiveDirective } from './directives/active-deactive.directive';
import { WebcamModule } from 'ngx-webcam';

@NgModule({
  declarations: [
    AddNewUserComponent,
    UserFormComponent,
    UserListComponent,
    UpdateUserComponent,
    CapitalizePipe,
    GenderRadioComponent,
    HidElementDirective,
    ActiveDeactiveDirective,
  ],
  imports: [
    CommonModule,
    FormlyModule.forRoot({
      types: [
        {
          name: 'file',
          component: FormlyFieldFileComponent,
          wrappers: ['form-field'],
        },
        {
          name: 'gender-radio',
          component: GenderRadioComponent,
          wrappers: ['form-field'],
        },
      ],
    }),
    FormlyBootstrapModule,
    ReactiveFormsModule,
    RouterModule.forChild(userss),
    WebcamModule
  ],
  exports: [CapitalizePipe],
})
export class UserModule {}
