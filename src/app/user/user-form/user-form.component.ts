import { HttpClient } from '@angular/common/http';
import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnInit,
  Output,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Data } from '../../../data.service';
import { FormGroup } from '@angular/forms';
import { FormlyFieldConfig, FormlyFormOptions } from '@ngx-formly/core';
import { catchError, map, Observable, of, Subject } from 'rxjs';
import { messages } from '../../../configuration';
import { DomSanitizer } from '@angular/platform-browser';
import { user } from '../../data';
export const validationMessage = {
  required: (error, field: FormlyFieldConfig) => 'This field is required',
  minLength: (error, field: FormlyFieldConfig) =>
    'The min length for this field must be 3',
  maxLength: (error, field: FormlyFieldConfig) =>
    'The max length for this field must be 10',
};

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css',
})
export class UserFormComponent implements OnChanges {
  constructor(
    public toastr: ToastrService,
    public httpClient: HttpClient,
    public router: Router,
    public activeRout: ActivatedRoute,
    public sanitize: DomSanitizer
  ) {}
  public previewURL: string | ArrayBuffer | null = null;
  public data = inject(Data);
  form = new FormGroup({});
  @Input() user: any;
  public selectedFile: null | File;
  model: user;
  clicked: boolean = false;

  public currentDate: Date = new Date();

  @Output() addNewUseer = new EventEmitter<any>();
  @Output() updateUser = new EventEmitter<any>();

  ngOnChanges(): void {
    if (this.user) {
      console.log('receivedgfgfgfgf user', this.user);
      this.model = {
        firstName: this.user.fName,
        lastName: this.user.lName,
        username: this.user.username,
        password: this.user.password,
        contact: this.user.mPhone,
        role: this.user.role,
        dateOfBirth: this.user.DOB
          ? new Date(this.user.DOB).toISOString().substring(0, 10)
          : '',
        fileName: this.user.fileName,
        gender: this.user.gender,
      };
      this.form.markAllAsTouched();
    }
  }
   
  fields: FormlyFieldConfig[] = [
    {
      key: 'firstName',
      type: 'input',
      templateOptions: {
        type: 'text',
        label: 'First Name',
        placeholder: 'Enter your first name',
        required: true,
        minLength: 3,
        maxLength: 15,
      },
      validation: {
        messages: validationMessage,
      },
    },
    {
      key: 'lastName',
      type: 'input',
      templateOptions: {
        type: 'text',
        label: 'Last Name',
        placeholder: 'Enter your last name',
        required: true,
        minLength: 3,
        maxLength: 15,
      },
      validation: {
        messages: validationMessage,
      },
    },
    {
      key: 'username',
      type: 'input',
      templateOptions: {
        type: 'text',
        label: 'Username',
        placeholder: 'Enter username',
        required: true,
        minLength: 3,
        maxLength: 10,
      },

      asyncValidators: {
        validation: [
          {
            expression: (control) => {
              const value = control.value;
              console.log('uuiiiii', this.user?.uuid);
              const authenticateUsername = this.user?.uuid
                ? `${messages.url}/users/username/${this.user.uuid}/${value}`
                : `${messages.url}/users/username/${value}`;

              console.log('authentict', authenticateUsername);

              return this.httpClient.get(authenticateUsername).pipe(
                map((isAvailable: Boolean) => {
                  console.log('iiiiiiiiiiis', isAvailable);
                  return isAvailable ? { usernameTaken: true } : null;
                }),
                catchError(() => of(null))
              );
            },
          },
        ],
      },
      validation: {
        messages: {
          ...validationMessage,
          usernameTaken: 'This username is taken by another member',
        },
      },
    },
    {
      key: 'dateOfBirth',
      type: 'input',
      templateOptions: {
        label: 'Date of birth',
        type: 'date',
      },
    },

    {
      key: 'password',
      type: 'input',
      templateOptions: {
        label: 'Password',
        type: 'password',
        placeholder: 'Enter your password',
        required: true,
      },
    },
    {
      key: 'contact',
      type: 'input',
      templateOptions: {
        type: 'number',
        label: 'Mobile phone',
        placeholder: 'Enter your phone',
        required: true,
      },
      validators: {
        validation: [
          {
            expression: (control) => {
              const controlValue = control.value?.toString();
              return controlValue?.length === 11;
            },
            message: (error, field: FormlyFieldConfig) =>
              'Please enter a valid phone number',
          },
        ],
      },
    },
    {
      key: 'gender',
      type: 'gender-radio',
      templateOptions: {
        placeholder: 'this is to describe the gender',
        label: 'Gender',
        options: [
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' },
        ],
        required: true,
      },
    },
    {
      key: 'role',
      type: 'select',
      templateOptions: {
        label: 'Select user role',
        placeholder: 'Select user role',
        options: [
          { label: 'Admin', value: 'admin' },
          { label: 'User', value: 'user' },
          { label: 'Guest', value: 'guest' },
        ],
        required: true,
      },
    },
  ];
  onFileUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.selectedFile = file;
      const reader = new FileReader();
      console.log('selected fileeeeee', this.selectedFile);
      const extension = this.selectedFile.name.substring(
        this.selectedFile.name.indexOf('.') + 1
      );
      if (!['jpg', 'png', 'jpeg'].includes(extension)) {
        this.toastr.error('The uploaded file is not image', 'Error', {
          positionClass: 'toast-top-center',
        });
        const fileElement = document.getElementById(
          'userImage'
        ) as HTMLInputElement;
        fileElement.value = '';
        return;
      }
      reader.onload = () => (this.previewURL = reader.result);
      reader.readAsDataURL(this.selectedFile);
    }
    console.log('formmmmmmmmmmm',this.form)
  }

  sanitizeUrl(imageName: string) {
    const url = imageName ? this.data.imageURL + imageName : '';
    return this.sanitize.bypassSecurityTrustUrl(url);
  }

  onSubmit() {
    // Object.keys(this.form.controls).forEach(controlName => {
    //   const control = this.form.get(controlName);
    //   console.log(`${controlName} Valid:`, control.valid);
    //   console.log(`${controlName} Touched:`, control.touched);
    //   console.log(`${controlName} Dirty:`, control.dirty);
    //   console.log(`${controlName} Errors:`, control.errors);
    // });
    console.log(this.form.valid);
    console.log(this.form.value);

    // Object.keys(this.form.controls).forEach((controlName) => {
    //   // console.log(controlName)
    //   const control = this.form.get(controlName);
    //   if (control.invalid) {
    //     console.log(controlName);
    //   } else {
    //     console.log('fffdfdfdfdfd', control);
    //   }
    // });
    if (this.form.valid) {
      
      console.log('gender', this.form.get('gender')?.value);
      const formData = new FormData();

      formData.append('fName', this.form.get('firstName')?.value);
      formData.append('lName', this.form.get('lastName')?.value);
      formData.append('username', this.form.get('username')?.value);
      formData.append('password', this.form.get('password')?.value);
      formData.append('mPhone', this.form.get('contact')?.value);
      formData.append('role', this.form.get('role')?.value);

      formData.append('gender', this.form.get('gender')?.value);
      if (this.selectedFile) {
        formData.append('imageName', this.selectedFile);
      }
      if (this.form.get('dateOfBirth').value) {
        formData.append('DOB', this.form.get('dateOfBirth')?.value);
      }
      this.user
        ? this.updateUser.emit(formData)
        : this.addNewUseer.emit(formData);
    }
  }
}
