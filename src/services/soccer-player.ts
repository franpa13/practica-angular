import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ResponsePlayers } from '../interfaces/players.types';

const headers = {
  'x-rapidapi-key': '2c3c94f44bmsh0b2d02685dda731p1beed7jsnf8d0835cf53d',
  'x-rapidapi-host': 'free-api-live-football-data.p.rapidapi.com',
}
@Injectable({
  providedIn: 'root',
})

export class SoccerPlayer {

  private http = inject(HttpClient)

  getPlayers(name: string) {
    return this.http.get<ResponsePlayers>(`https://free-api-live-football-data.p.rapidapi.com/football-players-search?search=${name}`, { headers })
  }
}
