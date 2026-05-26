// Configuración global de la aplicación (equivalente a AppModule en versiones anteriores de Angular).
// Aquí se registran los "providers": servicios disponibles en toda la app.
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(), // Captura errores globales del navegador (ej. promesas sin catch)
    provideRouter(routes),
    provideHttpClient()    // Activa el sistema de rutas con las rutas definidas en app.routes.ts
  ]
};
