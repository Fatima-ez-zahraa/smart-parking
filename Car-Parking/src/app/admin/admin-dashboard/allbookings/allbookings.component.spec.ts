import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AllbookingsComponent } from './allbookings.component';

describe('AllbookingsComponent', () => {
  let component: AllbookingsComponent;
  let fixture: ComponentFixture<AllbookingsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AllbookingsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AllbookingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
