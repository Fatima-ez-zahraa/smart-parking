import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AddSlotComponent } from './add-slot.component';

describe('AddSlotComponent', () => {
  let component: AddSlotComponent;
  let fixture: ComponentFixture<AddSlotComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AddSlotComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddSlotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
