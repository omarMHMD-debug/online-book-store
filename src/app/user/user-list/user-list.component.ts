import {
  AfterViewInit,
  Component,
  inject,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { ToastrService } from 'ngx-toastr';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ConfirmationModalComponent } from '../../confirmation-modal/confirmation-modal.component';
import { Data } from '../../../data.service';
import { deleteUserResponse } from '../../data';
import * as Papa from 'papaparse';
import { HttpClient } from '@angular/common/http';
import { messages } from '../../../configuration';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-users',
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
})
export class UserListComponent implements AfterViewInit, OnInit {
  public data = inject(Data);
  public users: any;
  @ViewChild('templateContent') public modelContent!: TemplateRef<any>;
  public selectedValue: string;

  public subscribe:Subscription;


  constructor(
    public router: Router,
    public sanitize: DomSanitizer,
    public toastr: ToastrService,
    public modalService: NgbModal,
    public route: ActivatedRoute,
    public httpClient: HttpClient
  ) {}
  ngOnInit(): void {
      console.log(this.data.getUserRole)
  }
  ngAfterViewInit(): void {
    this.getUsersData();
    this.modalService.open(this.modelContent)
  }
  getUsersData() {
    this.data.getUsers().subscribe({
      next: (res) => {
        this.users = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  addNewUser() {
    this.modalService.open(this.modelContent);
  }

  sanitizeUrl(imageName: string) {
    const url = this.data.imageURL + imageName;
    return this.sanitize.bypassSecurityTrustUrl(url);
  }

  deleteUser(uuid: string) {
    const modalRef = this.modalService.open(ConfirmationModalComponent, {
      backdrop: 'static',
      keyboard: false,
    });

    modalRef.componentInstance.title = 'Delete user';
    modalRef.componentInstance.message =
      'Are you sure you want to delete this user?';

    modalRef.result.then(
      (res) => {
        if (res) {
          this.data.deleteUser(uuid).subscribe({
            next: (res: deleteUserResponse) => {
              this.users = this.users.filter((user) => user.uuid != uuid);
              this.toastr.success(res.message, 'Sucess', {
                positionClass: 'toast-bottom-center',
              });
            },
            error: (err) => {
              console.log(err.error);
              this.toastr.error(err.error, 'Internal Error', {
                positionClass: 'toast-top-center',
              });
            },
          });
        }
      },
      (reason) => {
        return;
      }
    );
  }
  updateUser(uuid: string) {
    this.router.navigate(['users-list/update-user'], { queryParams: { uuid } });
  }
  confirmation(uuid: string) {
    console.log(uuid);
    const modalRef = this.modalService.open(ConfirmationModalComponent, {
      backdrop: 'static',
      keyboard: false,
    });
    modalRef.componentInstance.title = 'Deactivate user';
    modalRef.componentInstance.message =
      'Are you sure you want to deactivate this user';

    modalRef.result.then(
      (res) => {
        this.data.changeUserRoleStatus(uuid).subscribe({
          next: (res) => {
            this.getUsersData();
            this.toastr.success('Success', res.message, {
              positionClass: 'toast-bottom-center',
            });
          },
          error: (err) => {
            console.log(err);
            this.toastr.error(err.error.message, 'Error', {
              positionClass: 'toast-top-center',
            });
          },
        });
      },

      (reason) => {
        return;
      }
    );
  }
  selectMe(value: string) {
    this.selectedValue = value;
    if (this.selectedValue == 'addNewUser') {
      this.modalService.dismissAll();
      this.router.navigate(['users-list/add-new-user']);
    } else if (this.selectedValue == 'BulkUploadUser') {
    } else {
      console.log('yeeeess', value);
      this.downloadUserData();
    }
    // console.log('yeeeess', value);
  }
  uploaded(event: any) {
    const file = event.target.files[0];
    this.CSVFileUploaded(file);
  }

  CSVFileUploaded(file: File) {
    Papa.parse(file, {
      complete: async (result) => {
        if (result) {
          const users = result.data.filter((res) => {
            return !Object.values(res).every(
              (value) => typeof value === 'string' && value.trim() == ''
            );
          });
          console.log(users);

          for (let user of users) {
            if (
              user.fName == '' ||
              user.lName == '' ||
              user.gender == '' ||
              user.role == '' ||
              user.password == '' ||
              user.mPhone == ''
            ) {
              console.log('there is an issue in user number', user);
              return;
            } else {
              const result = await this.checkUsername(user.username);
              if (result == true) {
                console.log('yeeeeeeeeeeeeeeeeeeeeeees', user.username);
                return;
              }
            }
          }
          this.data.addBulkUploadUsers(users).subscribe({
            next: (res) => {
              console.log('added users', res);
            },
            error: (err) => {
              console.log(err.message);
            },
          });
        }
        // console.log('filleeeeeeeeeeeeee', result.data);
      },
      header: true,
      skipEmptyLines: true,
    });
  }

  checkUsername(value: string) {
    return new Promise((resolve, reject) => {
      this.httpClient.get(`${messages.url}/users/username/${value}`).subscribe({
        next: (res) => {
          console.log(res);
          if (res == true) {
            return resolve(true);
          } else {
            resolve(false);
          }
        },
        error: (err) => {
          reject(false);
          console.log('erreerrrrrrrrrrrrr', err);
        },
      });
    });
  }
  downloadUserData() {
    this.data.getUserData().subscribe({
      next: (response) => {
        // Convert the response to a Blob object and specify the type as 'text/csv'
        const blob = new Blob([response], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);

        // Create a temporary anchor tag
        const a = document.createElement('a');
        a.href = url;
        a.download = 'data.csv'; // Set the desired filename for the download
        a.click();

        // Clean up the object URL after use
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.log('Error downloading CSV:', err);
      },
    });
  }
}
