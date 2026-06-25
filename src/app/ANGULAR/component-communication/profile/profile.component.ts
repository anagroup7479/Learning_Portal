import { Component, Input, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit,AfterViewChecked, OnDestroy, SimpleChanges, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})

export class ProfileComponent implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {

  @Input() name!: string;
  @ViewChild('textRef') textRef!: ElementRef;

  // 1️⃣ constructor
  constructor() {
    console.log('1️⃣ constructor called');
  }

  // 2️⃣ ngOnChanges
  ngOnChanges(changes: SimpleChanges) {
    console.log('2️⃣ ngOnChanges', changes);
  }

  // 3️⃣ ngOnInit
  ngOnInit() {
    console.log('3️⃣ ngOnInit');
  }

  // 4️⃣ ngDoCheck
  ngDoCheck() {
    console.log('4️⃣ ngDoCheck');
  }

  // 5️⃣ ngAfterContentInit
  ngAfterContentInit() {
    console.log('5️⃣ ngAfterContentInit');
  }

  // 6️⃣ ngAfterContentChecked
  ngAfterContentChecked() {
    console.log('6️⃣ ngAfterContentChecked');
  }

  // 7️⃣ ngAfterViewInit
  ngAfterViewInit() {
    console.log('7️⃣ ngAfterViewInit');
  }

  // 8️⃣ ngAfterViewChecked
  ngAfterViewChecked() {
    console.log('8️⃣ ngAfterViewChecked');
  }

  // 9️⃣ ngOnDestroy
  ngOnDestroy() {
    console.log('9️⃣ ngOnDestroy');
  }
}
