import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatePersonaje } from './update-personaje';

describe('UpdatePersonaje', () => {
  let component: UpdatePersonaje;
  let fixture: ComponentFixture<UpdatePersonaje>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UpdatePersonaje]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdatePersonaje);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
