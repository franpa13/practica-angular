import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FutbolPlayers } from './futbol-players';

describe('FutbolPlayers', () => {
  let component: FutbolPlayers;
  let fixture: ComponentFixture<FutbolPlayers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FutbolPlayers],
    }).compileComponents();

    fixture = TestBed.createComponent(FutbolPlayers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
