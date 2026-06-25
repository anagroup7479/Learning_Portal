import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-templates',
  templateUrl: './templates.component.html',
  styleUrls: ['./templates.component.css'],
})
export class TemplatesComponent {
  show: boolean | undefined;
  isLoggedIn: boolean = false;

  constructor(private router: Router) {}

  onBack() {
    this.router.navigate(['/ANGULAR/angular-home']);
  }

  showTemplate() {
    this.show = !this.show;
  }

  
  toggleLogin() {
    this.isLoggedIn = !this.isLoggedIn;
  }
}
