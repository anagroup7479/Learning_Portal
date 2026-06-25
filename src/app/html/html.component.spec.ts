import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HTMLComponent } from './html.component';

describe('HTMLComponent', () => {
  let component: HTMLComponent;
  let fixture: ComponentFixture<HTMLComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HTMLComponent]
    });
    fixture = TestBed.createComponent(HTMLComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
