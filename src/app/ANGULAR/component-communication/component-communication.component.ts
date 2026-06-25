import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-component-communication',
  templateUrl: './component-communication.component.html',
  styleUrls: ['./component-communication.component.css']
})
export class ComponentCommunicationComponent {

  constructor(private router:Router){}

  onBack(){
    this.router.navigate(['/ANGULAR/angular-home']);
  }

  userName = 'Akshay';

  changeName() {
    this.userName = 'Navale';
  }

  show = true;

}
