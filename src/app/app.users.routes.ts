import { Routes } from '@angular/router';
import { AddNewUserComponent } from './user/add-new-user/add-new-user.component';
import { UpdateBookComponent } from './update-book/update-book.component';
import { UserListComponent } from './user/user-list/user-list.component';
import { UpdateUserComponent } from './user/update-user/update-user.component';

export const userss: Routes = [
  {
    path: '',
    // component: UsersComponent,

    children: [
      {
        path: '',
        // loadComponent: () =>
        //   import('./user/user-list/user-list.component').then(
        //     (mode) => mode.UserListComponent
        //   ),
        component:UserListComponent
      },
      {
        path: 'add-new-user',
        // loadComponent: () =>
        //   import('./user/add-new-user/add-new-user.component').then(
        //     (mode) => mode.AddNewUserComponent
        //   ),
          component:AddNewUserComponent
      },
      {
        path: 'update-user', 
        // loadComponent: () =>   //these only works correctly with standalone components.
        //   import('./user/update-user/update-user.component').then(
        //     (mode) => mode.UpdateUserComponent
        //   ),
        component:UpdateUserComponent
      },
    ],
  },
];
