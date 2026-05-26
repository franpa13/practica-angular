import { Component, Input } from '@angular/core';
import { Carrera } from '../../interfaces/race.types';

@Component({
  selector: 'app-table-races',
  imports: [],
  templateUrl: './table-races.html',
  styleUrl: './table-races.css',
})
export class TableRaces {

  @Input() carreras: Carrera[] = [];



}
