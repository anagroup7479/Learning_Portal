import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicesDependencyInjectionComponent } from './services-dependency-injection.component';

describe('ServicesDependencyInjectionComponent', () => {
  let component: ServicesDependencyInjectionComponent;
  let fixture: ComponentFixture<ServicesDependencyInjectionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServicesDependencyInjectionComponent]
    });
    fixture = TestBed.createComponent(ServicesDependencyInjectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
