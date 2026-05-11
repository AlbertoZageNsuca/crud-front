import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrashedComponent } from './trashed.component';

describe('Trashed', () => {
  let component: TrashedComponent;
  let fixture: ComponentFixture<TrashedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrashedComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TrashedComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
