import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MOCKAPIComponent } from './mock-api.component';

describe('MOCKAPIComponent', () => {
  let component: MOCKAPIComponent;
  let fixture: ComponentFixture<MOCKAPIComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MOCKAPIComponent]
    });
    fixture = TestBed.createComponent(MOCKAPIComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
