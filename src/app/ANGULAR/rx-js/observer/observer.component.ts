import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { interval, Observable } from 'rxjs';

@Component({
  selector: 'app-observer',
  templateUrl: './observer.component.html',
  styleUrls: ['./observer.component.css']
})
export class ObserverComponent {
  showPdfModal: boolean = false;
  showVideoModal: boolean = false;
  pdfPath: string = 'assets/document/RxJs Observer.pdf';
  videoPath: string = 'https://www.youtube.com/embed/FSQIJtG6Ne8';
  pdfUrl!: SafeResourceUrl;
  videoUrl!: SafeResourceUrl;

  message: string = '';
  result: string = '';
  counter: number = 0;

  constructor(
    private router: Router,
    private sanitizer: DomSanitizer
  ) {
    this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfPath);
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.videoPath);
  }

  // Example 1
  startObservable() {
    const myObservable = new Observable(observer => {
      observer.next('Hello');
      observer.next('Welcome');
      observer.next('RxJS Observer Example');
      observer.complete();
    });

    myObservable.subscribe({
      next: (value) => {
        this.message += value + ' | ';
      },
      error: (err) => {
        console.log(err);
      },
      complete: () => {
        this.message += 'Completed!';
      }
    });
  }

  // Example 2
  startObservable1() {
    const myObservable = new Observable(observer => {
      observer.next('Step 1');
      observer.next('Step 2');
      observer.error('Something went wrong!');
      observer.next('Step 3'); // This will NOT execute
      observer.complete();
    });

    myObservable.subscribe({
      next: (value) => {
        this.result += value + ' | ';
      },
      error: (err) => {
        this.result += 'Error: ' + err;
      },
      complete: () => {
        this.result += 'Completed!';
      }
    });
  }

  //Example 3
  startTimer() {
    const timerObservable = interval(1000);
    timerObservable.subscribe({
      next: (value) => {
        this.counter = value;
      },
      error: (err) => {
        console.log(err);
      },
      complete: () => {
        console.log('Completed');
      }
    });
  }

  onBack() {
    this.router.navigate(['/ANGULAR/rx-js']);
  }

  /* ================= PDF ================= */

  openPdf() {
    this.showPdfModal = true;
  }

  closePdf() {
    this.showPdfModal = false;
  }

  /* ================= VIDEO ================= */

  openVideo() {
    this.showVideoModal = true;
  }

  closeVideo() {
    this.showVideoModal = false;
  }
}