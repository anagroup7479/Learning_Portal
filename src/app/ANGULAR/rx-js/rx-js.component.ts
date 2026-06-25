import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AppRoutingModule } from "src/app/app-routing.module";

@Component({
  selector: 'app-rx-js',
  templateUrl: './rx-js.component.html',
  styleUrls: ['./rx-js.component.css'],
})
export class RxJsComponent {

  constructor(private router: Router) { }

  onBack() {
    this.router.navigate(['/ANGULAR/angular-home']);
  }

  onObservable() {
    this.router.navigate(['/ANGULAR/rx-js/observable']);
  }

  onObserver() {
    this.router.navigate(['/ANGULAR/rx-js/observer']);
  }

  onOperators() {
    this.router.navigate(['/ANGULAR/rx-js/operators']);
  }

  onSubscription() {
    this.router.navigate(['/ANGULAR/rx-js/subscription']);
  }

  onSubject() {
    this.router.navigate(['/ANGULAR/rx-js/subject']);
  }

  onScheduler() {
    this.router.navigate(['/ANGULAR/rx-js/scheduler']);
  }

}
