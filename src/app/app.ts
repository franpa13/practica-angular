// Componente raíz de la aplicación. Es el primer componente que Angular renderiza,
// identificado por el selector 'app-root' que está en index.html.
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Form } from "../components/form/form";
import { Api } from "../components/api/api";
import { FutbolPlayers } from "../components/futbol-players/futbol-players";

@Component({
  selector: 'app-root',        // Coincide con <app-root> en index.html
  imports: [RouterOutlet, Form, Api, FutbolPlayers], // Registra los componentes que usa este template
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // signal() es la forma reactiva de Angular para declarar variables.
  // Cuando cambia su valor, Angular actualiza automáticamente el template.
  protected readonly title = signal('practica-form');
}
