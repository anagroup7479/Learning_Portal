import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LOGINComponent implements OnInit {
  formData!: FormGroup;
  login = false;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.formData = new FormGroup({
      email: new FormControl("", [Validators.required, Validators.email]),
      password: new FormControl("", [Validators.required, Validators.minLength(6)])
    });
  }

  onFormSubmit(data: any) {
    if (this.formData.invalid) return;

    this.http.get("https://64ec4953f9b2b70f2bfa0a5e.mockapi.io/api/users")
      .subscribe((result: any) => {
        this.login = result.some((user: any) => user.email === data.email && user.password === data.password);
        
        if (this.login) {
          alert("Login Successful");
          this.router.navigate(['/dashboard']); // Redirect after login
        } else {
          alert("Invalid Credentials");
        }
      });
  }
}
