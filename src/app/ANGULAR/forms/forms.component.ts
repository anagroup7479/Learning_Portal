import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forms',
  templateUrl: './forms.component.html',
  styleUrls: ['./forms.component.css']
})
export class FormsComponent {
  user = {
    name: '',
    email: '',
    age: null,
    gender: '',
    // terms: false,
  };

  // Define the FormGroup
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]), // Email validation
    password: new FormControl('', [Validators.required, Validators.minLength(6)]), // Password validation
  });

  constructor(private router: Router) { }

  onBack() {
    this.router.navigate(['/ANGULAR/angular-home']);
  }

  onSubmit() {
    console.log('Form Submitted:', this.user);
    alert("Your Form Submitted Sucessfully")
  }

  // Handle form submission
  onSubmitForm() {
    console.log('Form Submitted:', this.loginForm.value);
    alert("Your Form Submitted Sucessfully")
  }

}
