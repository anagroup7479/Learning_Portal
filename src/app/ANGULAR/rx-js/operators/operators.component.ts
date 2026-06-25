import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-operators',
  templateUrl: './operators.component.html',
  styleUrls: ['./operators.component.css']
})
export class OperatorsComponent {
 constructor(private router: Router) { }

  onBack() {
    this.router.navigate(['/ANGULAR/rx-js']);
  }

  onMap() {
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
