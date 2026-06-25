import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-pipe',
  templateUrl: './pipe.component.html',
  styleUrls: ['./pipe.component.css']
})
export class PipeComponent {
  today: Date = new Date();
  items: string[] = ['Apple', 'Banana', 'Cherry', 'Date'];
  user = { name: 'Akshay Navale', age: 30, city: 'Kolhapur' };
  searchText: string = '';
  data$: Observable<string> = of('Async Pipe Example');
 

  constructor(private router: Router) { }

  onBack() {
    this.router.navigate(['/ANGULAR/angular-home']);
  }


}
