import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableRaces } from './table-races';

describe('TableRaces', () => {
  let component: TableRaces;
  let fixture: ComponentFixture<TableRaces>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableRaces],
    }).compileComponents();

    fixture = TestBed.createComponent(TableRaces);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
