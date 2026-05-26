import { Component, inject, Input, signal } from '@angular/core';
import { TableRaces } from '../table-races/table-races';
import { Carrers } from '../../services/carrers';
import { Carrera } from '../../interfaces/race.types';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-api',
  imports: [TableRaces, FormsModule],
  templateUrl: './api.html',
  styleUrl: './api.css',
})
export class Api {
  private carrerasService = inject(Carrers);

  searchValue: number = 0

  carreras = signal<Carrera[]>([]);
  loader = signal<boolean>(false)
  buscar(year: number) {
    this.loader.set(true)
    this.carrerasService.getCarrers(year).subscribe({
      next: (data) => {
        this.carreras.set(data.results)
        this.loader.set(false)
      },
      error: (err) => {
        console.error(err, "err")
        console.log(err);
        this.loader.set(false)
      }
    })

  }
}
