import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetsMenu } from './sets-menu';

describe('SetsMenu', () => {
  let component: SetsMenu;
  let fixture: ComponentFixture<SetsMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetsMenu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetsMenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
