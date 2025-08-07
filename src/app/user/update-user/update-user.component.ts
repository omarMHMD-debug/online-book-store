import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Data } from '../../../data.service';

@Component({
  selector: 'app-update-user',
  templateUrl: './update-user.component.html',
  styleUrl: './update-user.component.css',
})
export class UpdateUserComponent implements OnInit {
  constructor(
    public toastr: ToastrService,
    public httpClient: HttpClient,
    public router: Router,
    public activeRout: ActivatedRoute
  ) {}
  public id: null;
  public data = inject(Data);

  public user: any;

  ngOnInit(): void {
    this.activeRout.queryParams.subscribe((params) => {
      this.id = params['uuid'];
      if (this.id) {
        this.data.getUserById(this.id).subscribe({
          next: (res) => {
            console.log(res);
            this.user = { ...res };
          },
          error: (err) => {
            console.log('eerrrrrrrr', err);
          },
        });
      }
    });
  }
  updateUser(event: FormData) {
    event.append('uuid', this.user.uuid);

    this.data.updateUser(event).subscribe({
      next: (res) => {
        console.log('rrrrrr', res);
        if (res) {
          this.toastr.success('Success', res.message, {
            positionClass: 'toast-bottom-center',
          });
          this.router.navigate(['users-list']);
        }
      },
      error: (err) => {
        this.toastr.error('Error', err.message, {
          positionClass: 'toast-top-center',
        });
      },
    });
  }
}
