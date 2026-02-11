
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Opendata {
  url:string='https://api.euskadi.eus/air-quality';

  constructor(private http:HttpClient){}

  stations():Observable<StationsResponse>{
    return this.http.get<StationsResponse>(this.url+'/stations');
  }

  station_info(station_id:string):Observable<StationsResponse>{
    return this.http.get<StationsResponse>(this.url+'/stations/'+station_id);
  }
  

}

export interface StationsResponse{
  features:Feature[];
}

export interface Feature{
  properties:Properties;
}

export interface Properties{
  id:string;
  name:string;
  address:string;
  location:Location;
}

export interface Location{
  municipality:string;
  county:string;
}