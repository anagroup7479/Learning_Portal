import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-angular-home',
  templateUrl: './angular-home.component.html',
  styleUrls: ['./angular-home.component.css']
})

export class AngularHomeComponent {

  constructor(private router:Router){}

  onBack(){
    this.router.navigate(['home-page']);
  }

}
