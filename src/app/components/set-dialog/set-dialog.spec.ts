import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetDialog } from './set-dialog';

describe('SetDialog', () => {
  let component: SetDialog;
  let fixture: ComponentFixture<SetDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
