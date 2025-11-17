import { Component, OnInit } from '@angular/core';
import { Personaje } from '../../models/personaje';
import { ServiceSeries } from '../../services/service.series';
import { ActivatedRoute, Params } from '@angular/router';

@Component({
  selector: 'app-details-personaje',
  standalone: false,
  templateUrl: './details-personaje.html',
  styleUrl: './details-personaje.css',
})
export class DetailsPersonaje implements OnInit{
public idSerierecibida!:number;
public personajes!:Array<Personaje>
constructor(private _service:ServiceSeries,private _activeRoute:ActivatedRoute){}

ngOnInit(): void {
  this._activeRoute.params.subscribe((parametros:Params)=>{
      //DENTRO DE PARAMS es donde recibimos los parámetros por su :name
        this.idSerierecibida=parseInt(parametros['idSerie']);
        console.log(this.idSerierecibida);
        //cargamos los detalles de la serie
        this._service.findPersonajesSerie(this.idSerierecibida).subscribe(response=>{
          console.log("Cargando personajes: "+ response)
          this.personajes=response;
        })
      }) 
}

}
