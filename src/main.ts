// Punto de entrada de la aplicación Angular.
// bootstrapApplication arranca la app usando el componente raíz (App)
// junto con la configuración global definida en app.config.ts.
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err)); // Si algo falla al iniciar, lo muestra en consola
