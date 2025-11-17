import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Personaje } from '../../models/personaje';
import { Serie } from '../../models/serie';
import { ServiceSeries } from '../../services/service.series';
import { Router } from '@angular/router';

@Component({
  selector: 'app-update-personaje',
  standalone: false,
  templateUrl: './update-personaje.html',
  styleUrl: './update-personaje.css',
})
export class UpdatePersonaje implements OnInit{
public series!:Array<Serie>;
public personajes!:Array<Personaje>
//recogemos los valores de los 2 selects
@ViewChild("selectidPersonaje")selectidPersonaje!:ElementRef;
@ViewChild("selectidSerie")selectidSerie!:ElementRef;
  constructor(private _service:ServiceSeries,private _router:Router){}
  ngOnInit(): void {
    this._service.getSeries().subscribe(response=>{
      this.series=response;
    })
    //cargamos todos los personajes también
    this._service.getPersonajes().subscribe(response=>{
      this.personajes=response;
    })
  }

  updatePersonaje():void{
    let idPersonaje=parseInt(this.selectidPersonaje.nativeElement.value);
    let idSerie=parseInt(this.selectidSerie.nativeElement.value);
    console.log("Actualizando personaje: "+idPersonaje+" a la serie: "+idSerie );
    //lamamos a la función update
    this._service.updatePersonaje(idPersonaje,idSerie).subscribe(()=>{
      this._router.navigate(["/detailspersonajes",idSerie])
    })
  }

}
