import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewTestResultsOfUser } from './view-test-results-of-user';

describe('ViewTestResultsOfUser', () => {
  let component: ViewTestResultsOfUser;
  let fixture: ComponentFixture<ViewTestResultsOfUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewTestResultsOfUser]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewTestResultsOfUser);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
