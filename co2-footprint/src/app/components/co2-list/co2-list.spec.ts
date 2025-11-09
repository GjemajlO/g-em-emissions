import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Co2List } from './co2-list';

describe('Co2List', () => {
  let component: Co2List;
  let fixture: ComponentFixture<Co2List>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Co2List]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Co2List);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
