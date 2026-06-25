import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, interval, Observable, of, Subscription, switchMap, take } from 'rxjs';

@Component({
  selector: 'app-observable',
  templateUrl: './observable.component.html',
  styleUrls: ['./observable.component.css']
})
export class ObservableComponent {
  showPdfModal: boolean = false;
  showVideoModal: boolean = false;
  pdfUrl: SafeResourceUrl;
  youtubeUrl: SafeResourceUrl;
  pdfPath: string = 'assets/document/RxJs Observable.pdf';
  youtubeLink: string = 'https://www.youtube.com/embed/FSQIJtG6Ne8';

  message: string[] = [];               // Example 1

  counter: number[] = [];               // Example 2
  subscription!: Subscription;          // Example 2

  searchControl = new FormControl('');  // Example 2
  results: string[] = [];               // Example 2

  constructor(private router: Router, private sanitizer: DomSanitizer) {
    this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfPath);
    this.youtubeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.youtubeLink);
  }


  ngOnInit() {
    // Example 1 Code
    const myObservable = new Observable<string>(observer => {
      observer.next('Hello');
      observer.next('Akshay');
      observer.next('Welcome to RxJS');
      observer.complete();
    });

    myObservable.subscribe({
      next: value => this.message.push(value),
      error: err => console.log(err),
      complete: () => console.log('Completed')
    });

    // Example 2 Code
    this.subscription = interval(1000).pipe(take(5)).subscribe(value => {
      this.counter.push(value);
    });

    // Example 3 Code
    this.searchControl.valueChanges
      .pipe(debounceTime(500),distinctUntilChanged(),
        switchMap(value => this.fakeApi(value || '')))
        .subscribe(data => {
        this.results = data;
      });
  }
  
  fakeApi(query: string) {  // Example 3 Code
    const users = ['Akshay', 'Advait', 'Niraj', 'Kunal', 'Reyansh'];
    const filtered = users.filter(user =>
      user.toLowerCase().includes(query.toLowerCase())
    );
    return of(filtered);
  }

  ngOnDestroy() {     // Example 2 Code
    this.subscription.unsubscribe();
  }

  onBack() {
    this.router.navigate(['/ANGULAR/rx-js']);
  }

  onClose() {
    this.router.navigate(['ANGULAR/rx-js']);
  }

  openPdf() {
    this.showPdfModal = true;
  }

  closePdf() {
    this.showPdfModal = false;
  }

  openVideo() {
    this.showVideoModal = true;
  }

  closeVideo() {
    this.showVideoModal = false;
  }

}