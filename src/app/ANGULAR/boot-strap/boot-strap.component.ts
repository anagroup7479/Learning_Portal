import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-boot-strap',
  templateUrl: './boot-strap.component.html',
  styleUrls: ['./boot-strap.component.css']
})
export class BootStrapComponent {
 
  constructor(private router: Router) { }
  
  onBack() {
    this.router.navigate(['/ANGULAR/angular-home']);
  }
}
