import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home-component/home-component';
import { CreatePersonaje } from './components/create-personaje/create-personaje';
import { UpdatePersonaje } from './components/update-personaje/update-personaje';
import { DetailsSerie } from './components/details-serie/details-serie';
import { DetailsPersonaje } from './components/details-personaje/details-personaje';

const routes: Routes = [
  {path:"",component:HomeComponent},
  {path:"create",component:CreatePersonaje},
  {path:"update",component:UpdatePersonaje},
  {path:"detailsserie/:idSerie",component:DetailsSerie},
  {path:"detailspersonajes/:idSerie",component:DetailsPersonaje},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
