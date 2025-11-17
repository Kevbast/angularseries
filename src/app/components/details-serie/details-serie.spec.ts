import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsSerie } from './details-serie';

describe('DetailsSerie', () => {
  let component: DetailsSerie;
  let fixture: ComponentFixture<DetailsSerie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailsSerie]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsSerie);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
