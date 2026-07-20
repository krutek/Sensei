import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PracticeComponentDetail } from './practice-component-detail';

describe('PracticeComponentDetail', () => {
  let component: PracticeComponentDetail;
  let fixture: ComponentFixture<PracticeComponentDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PracticeComponentDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(PracticeComponentDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
