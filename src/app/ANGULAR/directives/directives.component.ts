import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-directives',
  templateUrl: './directives.component.html',
  styleUrls: ['./directives.component.css'],
})
export class DirectivesComponent {
  isLoading = true;
  role: string = 'user';
  isActive = false;
  isSuccess = true;
  isError = false;
  isActiveNew = true;
  isHidden = false;
  isDisabled = false;
  isDisabled1 = true;

  vehicles = [
    { id: 1, name: 'Toyota Corolla', type: 'Sedan' },
    { id: 2, name: 'Honda Civic', type: 'Sedan' },
    { id: 3, name: 'Ford Ranger', type: 'Truck' },
    { id: 4, name: 'Tesla Model S', type: 'Electric' },
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    setTimeout(() => {
      this.isLoading = false;
    }, 6000);
  }

  toggleStatus() {
    this.isActive = !this.isActive;
  }

  toggleColor() {
    this.isActiveNew = !this.isActiveNew;
  }

  toggle() {
    this.isHidden = !this.isHidden;
  }

  toggleDisable() {
    this.isDisabled = !this.isDisabled;
  }

  onBack() {
    this.router.navigate(['/ANGULAR/angular-home']);
  }
}
