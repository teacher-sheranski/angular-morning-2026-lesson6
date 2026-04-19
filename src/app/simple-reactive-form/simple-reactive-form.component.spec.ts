import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimpleReactiveFormComponent } from './simple-reactive-form.component';

describe('SimpleReactiveFormComponent', () => {
  let component: SimpleReactiveFormComponent;
  let fixture: ComponentFixture<SimpleReactiveFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpleReactiveFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SimpleReactiveFormComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
