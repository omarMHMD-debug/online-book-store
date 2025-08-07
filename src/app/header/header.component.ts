import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  constructor(public router: Router) {}

  onChange(value: string) {
    if (value == 'logout') {
      localStorage.removeItem('authToken');
      localStorage.removeItem('role')
      this.router.navigate(['/login']);
    }
  }
}
