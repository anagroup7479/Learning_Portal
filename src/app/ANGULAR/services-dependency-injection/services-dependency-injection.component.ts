import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-services-dependency-injection',
  templateUrl: './services-dependency-injection.component.html',
  styleUrls: ['./services-dependency-injection.component.css']
})
export class ServicesDependencyInjectionComponent {
  showPdfModal: boolean = false;
  pdfUrl: SafeResourceUrl;
  pdfPath: string = 'assets/document/Services & Dependency Injection.pdf';

  constructor(
    private router: Router,
    private sanitizer: DomSanitizer
  ) {
    this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfPath);
  }

  onBack() {
    this.router.navigate(['/ANGULAR/angular-home']);
  }

  onPdfBack(){
    this.closePdf();
    this.router.navigate(['/ANGULAR/services-dependency-injection']);
  }

  openPdf() {
    this.showPdfModal = true;
  }

  closePdf() {
    this.showPdfModal = false;
  }
}