import { Component, OnInit } from '@angular/core';
import { Serie } from '../../models/serie';
import { ServiceSeries } from '../../services/service.series';
import { ActivatedRoute, Params } from '@angular/router';

@Component({
  selector: 'app-details-serie',
  standalone: false,
  templateUrl: './details-serie.html',
  styleUrl: './details-serie.css',
})
export class DetailsSerie implements OnInit{
public idSerierecibida!:number;
public serie!:Serie;
constructor(private _service:ServiceSeries,private _activeRoute:ActivatedRoute){}

ngOnInit(): void {
  this._activeRoute.params.subscribe((parametros:Params)=>{
      //DENTRO DE PARAMS es donde recibimos los parámetros por su :name
        this.idSerierecibida=parseInt(parametros['idSerie']);
        console.log(this.idSerierecibida);
        //cargamos los detalles de la serie
        this._service.findSerie(this.idSerierecibida).subscribe(response=>{
          this.serie=response
        })
      }) 
}

}
