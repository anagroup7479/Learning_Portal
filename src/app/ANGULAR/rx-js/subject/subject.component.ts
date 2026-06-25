import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-subject',
  templateUrl: './subject.component.html',
  styleUrls: ['./subject.component.css']
})
export class SubjectComponent {
  showPdfModal: boolean = false;
  pdfUrl: SafeResourceUrl;
  pdfPath: string = 'assets/document/RxJs Subjects.pdf';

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
    this.router.navigate(['/ANGULAR/rx-js/Subject']);
  }

  openPdf() {
    this.showPdfModal = true;
  }

  closePdf() {
    this.showPdfModal = false;
  }
}
