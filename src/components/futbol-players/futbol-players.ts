import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SoccerPlayer } from '../../services/soccer-player';
import { Player } from '../../interfaces/players.types';

@Component({
  selector: 'app-futbol-players',
  imports: [FormsModule],
  templateUrl: './futbol-players.html',
  styleUrl: './futbol-players.css',
})
export class FutbolPlayers {
  private playersService = inject(SoccerPlayer)
  players = signal<Player[]>([])
  playerSearch: string = ""

  buscar() {
    this.playersService.getPlayers(this.playerSearch).subscribe({
      next: (data) => {
        console.log(data , "data response");
        
        this.players.set(data.response.suggestions)
      },
      error: (err) => {
        console.log(err);

      }
    })
  }

}
