import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsPersonaje } from './details-personaje';

describe('DetailsPersonaje', () => {
  let component: DetailsPersonaje;
  let fixture: ComponentFixture<DetailsPersonaje>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailsPersonaje]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsPersonaje);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
