import { Component, inject } from '@angular/core';
import { ListingComponent } from '../listing/listing.component';
import { user } from '../data';
import { Data } from '../../data.service';
import { DomSanitizer } from '@angular/platform-browser';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';

type Columns = {
  name: string;
};
@Component({
  selector: 'app-users',
  templateUrl: '../listing/listing.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent extends ListingComponent<user> {
  public data = inject(Data);
  public users: user[] = [];
  public columns: any[] = [];
  public entity: string = 'User'
  public usersKey: any = [];
  // 

  constructor(public sanitizer: DomSanitizer, public modalWind: NgbModal, public router: Router) {
    super(modalWind, router)
  }

  ngOnInit(): void {
    this.getUsersData();
  }

  getUsersData() {
    this.data.getUsers().subscribe({
      next: (res) => {
        this.users = res;
        console.log('ssssssssssssssss', this.users);
        this.usersKey = Object.keys(this.users[0]);
        this.usersKey.push("update", "delete")
        this.columns = this.usersKey.map((key) => {
          if (key == "update") {
            return {
              prop: key,
              name: key,
              cellTemplate: this.update
            }
          }
          else if (key == "delete") {
            return {
              prop: key,
              name: key,
              cellTemplate: this.deletee
            }

          }
          else if (key != 'imageName') {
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
        for (let i = 0; i < this.users.length; i++) {
          let imageUrl = this.users[i].imageName ? this.data.imageURL + this.users[i].imageName : this.data.userAvatar;
          this.users[i].imageName = imageUrl;
        }
        this.sendData(this.users, this.columns);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
