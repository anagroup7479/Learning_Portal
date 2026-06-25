import { Component } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-data-binding',
  templateUrl: './data-binding.component.html',
  styleUrls: ['./data-binding.component.css']
})
export class DataBindingComponent {

  title: string = 'THIS IS STRING INTERPOLUTION EXAPLE';
  propertTitle: string = 'THIS IS PROPERTY BINDING EXAPLE';
  enabled: boolean = false;
  sampleName: string | undefined;
  name: any = "";
  subject: any = "";

  constructor(private router:Router){}

  btnClick(name: string) {
    this.sampleName = name;
  }

  onBack(){
    this.router.navigate(['/ANGULAR/angular-home']);
  }

}
