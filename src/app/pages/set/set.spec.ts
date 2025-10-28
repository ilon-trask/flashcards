import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetType } from './set';

describe('Set', () => {
  let component: SetType;
  let fixture: ComponentFixture<SetType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
