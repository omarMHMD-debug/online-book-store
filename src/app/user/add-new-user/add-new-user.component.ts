import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Data } from '../../../data.service';
import { Toast, ToastrService } from 'ngx-toastr';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, map, of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { FormlyFieldConfig } from '@ngx-formly/core';

export const validationMessage = {
  required: (error, field: FormlyFieldConfig) => 'This field is required',
  minLength: (error, field: FormlyFieldConfig) =>
    'The min length for this field must be 3',
  maxLength: (error, field: FormlyFieldConfig) =>
    'The max length for this field must be 10',
};

@Component({
  selector: 'app-add-new-user',
  templateUrl: './add-new-user.component.html',
  styleUrl: './add-new-user.component.css',
})
export class AddNewUserComponent {
  constructor(
    public toastr: ToastrService,
    public router: Router
  ) 
  {}
  public data = inject(Data);
  
  addNewUser(event: FormData) {
    event.forEach((key,value)=>{
      console.log(key,' ',value)
    })
   
    this.data.addNewUser(event).subscribe({
      next: (res) => {
        this.toastr.success(res.message, 'Success', {
          positionClass: 'toast-bottom-center',
        });
        this.router.navigate(['users'])
      },
      error: (err) => {
        this.toastr.error(err.message, 'Error', {
          positionClass: 'toast-top-center',
        });
      },
    });
  }
}
