import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-html',
  templateUrl: './html.component.html',
  styleUrls: ['./html.component.css']
})
export class HTMLComponent {

  showPdfModal: boolean = false;
  pdfUrl!: SafeResourceUrl;
  pdfPath: string = '';
  pdfTitle: string = '';

  constructor(
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  onBack() {
    this.router.navigate(['/home-page']);
  }

  openPdf(type: string) {

    if (type === 'htmlIntrview') {
      this.pdfPath = 'assets/document/HTML.pdf';
      this.pdfTitle = 'HTML Notes';
    }

    if (type === 'htmlNots') {
      this.pdfPath = 'assets/document/HTML NOTS.pdf';
      this.pdfTitle = 'CSS Notes';
    }

    this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfPath);
    this.showPdfModal = true;
  }

  closePdf() {
    this.showPdfModal = false;
  }
}