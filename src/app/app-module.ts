import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { MenuComponent } from './components/menu-component/menu-component';
import { HomeComponent } from './components/home-component/home-component';
import { CreatePersonaje } from './components/create-personaje/create-personaje';
import { UpdatePersonaje } from './components/update-personaje/update-personaje';
import { DetailsSerie } from './components/details-serie/details-serie';
import { DetailsPersonaje } from './components/details-personaje/details-personaje';
import { ServiceSeries } from './services/service.series';

@NgModule({
  declarations: [
    App,
    MenuComponent,
    HomeComponent,
    CreatePersonaje,
    UpdatePersonaje,
    DetailsSerie,
    DetailsPersonaje
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),provideHttpClient(),ServiceSeries
  ],
  bootstrap: [App]
})
export class AppModule { }
