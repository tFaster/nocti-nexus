import { type ApplicationConfig, provideBrowserGlobalErrorListeners, } from '@angular/core';
import { provideRouter } from '@angular/router';
import { WIDGET_REGISTRY } from "@nocti-nexus/model";
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes),
    {
      provide: WIDGET_REGISTRY,
      useValue: {
        clock: () => import('@nocti-nexus/clock').then(m => m.ClockComponent),
      }
    }
  ],
};
