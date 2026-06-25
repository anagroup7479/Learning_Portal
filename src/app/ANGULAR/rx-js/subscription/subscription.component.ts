import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-subscription',
  templateUrl: './subscription.component.html',
  styleUrls: ['./subscription.component.css']
})
export class SubscriptionComponent {
showPdfModal: boolean = false;
  pdfUrl: SafeResourceUrl;
  pdfPath: string = 'assets/document/RxJs Subscription.pdf';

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
    this.router.navigate(['/ANGULAR/rx-js/subscription']);
  }

  openPdf() {
    this.showPdfModal = true;
  }

  closePdf() {
    this.showPdfModal = false;
  }

}
