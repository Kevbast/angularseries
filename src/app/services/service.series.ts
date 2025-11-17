import { Injectable } from "@angular/core";
import { HttpClient,HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "../../environments/environment.development";
import { Serie } from "../models/serie";
import { Personaje } from "../models/personaje";

@Injectable()
export class ServiceSeries{
     constructor(private _http:HttpClient){}

    getSeries():Observable<Array<Serie>>{
        let request="api/series";
        let apiUrl=environment.apiSeries + request;
        return this._http.get<Array<Serie>>(apiUrl);
    }
    findSerie(idSerie:number):Observable<Serie>{
        let request="api/series/"+idSerie;
        let apiUrl=environment.apiSeries + request;
        return this._http.get<Serie>(apiUrl);
    }
    findPersonajesSerie(idSerie:number):Observable<Array<Personaje>>{
        let request="api/series/personajesserie/"+idSerie;
        let apiUrl=environment.apiSeries + request;
        return this._http.get<Array<Personaje>>(apiUrl);
    }
    //Ahora seguimos con el create
    //PASAMOS AL INSERT NEESITAMOS HEADERS
    createPersonaje(personaje:Personaje):Observable<any>{//no devuelve nada así q ponemos any
        let json = JSON.stringify(personaje);//lo convertimos en json,como en react
        //CREAMOS LA CABECERA DE LA PETICION
        let header = new HttpHeaders();
        //INDICAMOS EL TIPO DE OBJETO A ENVIAR EN DATA
        header = header.set("Content-type","application/json");
        let request="api/personajes";
        let apiUrl=environment.apiSeries + request;

        return this._http.post(apiUrl,json,{headers:header});
    }

    //PARA EL UPDATE NECESITAMOS TODOS LOS PERSONAJES Y LA FUNCIÓN UPDATE
    getPersonajes():Observable<Array<Personaje>>{
        let request="api/personajes";
        let apiUrl=environment.apiSeries + request;
        return this._http.get<Array<Personaje>>(apiUrl);
    }  

    updatePersonaje(idPersonaje:number,idSerie:number):Observable<any>{//no devuelve nada así q ponemos any
        let request="api/personajes/"+idPersonaje+"/"+idSerie;
        let apiUrl=environment.apiSeries + request;

        let header = new HttpHeaders();
        //INDICAMOS EL TIPO DE OBJETO A ENVIAR EN DATA
        header = header.set("Content-type","application/json");

        return this._http.put(apiUrl,{headers:header});
    }

}