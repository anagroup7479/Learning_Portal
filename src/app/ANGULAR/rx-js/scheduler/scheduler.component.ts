import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-scheduler',
  templateUrl: './scheduler.component.html',
  styleUrls: ['./scheduler.component.css']
})
export class SchedulerComponent {
  showPdfModal: boolean = false;
  pdfUrl: SafeResourceUrl;
  pdfPath: string = 'assets/document/RxJs Schedulers.pdf';

  constructor(
    private router: Router,
    private sanitizer: DomSanitizer
  ) {
    this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfPath);
  }

  onBack() {
    this.router.navigate(['/ANGULAR/rx-js']);
  }

  onPdfBack() {
    this.closePdf();
    this.router.navigate(['/ANGULAR/rx-js/scheduler']);
  }

  openPdf() {
    this.showPdfModal = true;
  }

  closePdf() {
    this.showPdfModal = false;
  }
}
