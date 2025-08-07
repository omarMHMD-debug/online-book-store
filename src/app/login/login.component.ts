import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Data } from '../../data.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  public login!: FormGroup;

  public Data = inject(Data);
  constructor(public toastr: ToastrService, public router: Router) {}

  ngOnInit(): void {
    this.login = new FormGroup({
      username: new FormControl('', {
        validators: [Validators.required],
      }),
      password: new FormControl('', {
        validators: [Validators.required],
      }),
    });
  }

  onSubmit() {
    if (!this.login.valid) {
      this.toastr.error('Please complete all of the required fields', 'Error', {
        positionClass: 'toast-top-center',
      });
    } else {
      {
        this.Data.login(this.login.value).subscribe({
          next: (res) => {
            console.log('ressssssssssss',res)
            if (res.token) {
              localStorage.setItem('authToken', res.token);
              localStorage.setItem('role', res.role);
              this.router.navigate(['']);
            } else {
              this.toastr.error(
                'Authentication token is not received',
                'Error',
                {
                  positionClass: 'toast-top-center',
                }
              );
            }
          },
          error: (err) => {
            console.log(err);
            this.toastr.error(
              err.error.message || 'The username or password are incorrect',
              'Error',
              {
                positionClass: 'toast-top-center',
              }
            );
          },
        });
      }
    }
  }
}
