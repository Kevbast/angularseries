import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Serie } from '../../models/serie';
import { ServiceSeries } from '../../services/service.series';
import { Personaje } from '../../models/personaje';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-personaje',
  standalone: false,
  templateUrl: './create-personaje.html',
  styleUrl: './create-personaje.css',
})
export class CreatePersonaje implements OnInit{
public series!:Array<Serie>
@ViewChild("cajanombre")cajanombre!:ElementRef
@ViewChild("cajaimagen")cajaimagen!:ElementRef
@ViewChild("selectidSerie")selectidSerie!:ElementRef

  constructor(private _service:ServiceSeries,private _router:Router){}
  ngOnInit(): void {
    this._service.getSeries().subscribe(response=>{
      this.series=response;
    })
  }

  createPersonaje():void{
    let idPersonaje=0;
    let nombre=this.cajanombre.nativeElement.value;
    let imagen=this.cajaimagen.nativeElement.value;
    let idSerie=parseInt(this.selectidSerie.nativeElement.value);

    let personaje= new Personaje(idPersonaje,nombre,imagen,idSerie);
    console.log("Insertando personaje: "+ personaje);
    //Llamamos al servicio insert
    this._service.createPersonaje(personaje).subscribe(()=>{
      this._router.navigate(["/detailspersonajes",idSerie])//mandamos a detailspersonajes de esa serie a la que hemos metido
    })
  }


}
