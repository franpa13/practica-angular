import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_KEY, API_URL } from '../envoirement/keys-api';
import {  ResponseCarrers } from '../interfaces/race.types';

const headers = {
  'x-rapidapi-key': API_KEY,
  'x-rapidapi-host': API_URL,
};

@Injectable({
  providedIn: 'root',
})
export class Carrers {



  private http = inject(HttpClient)

  getCarrers(year: number) {
    const carrers = this.http.get<ResponseCarrers >(`https://f1-live-motorsport-data.p.rapidapi.com/races/${year}`, { headers })

    return carrers

  }
}
