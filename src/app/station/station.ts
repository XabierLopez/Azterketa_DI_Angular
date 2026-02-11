import { Component } from '@angular/core';
import { Opendata } from '../services/opendata';
import { ActivatedRoute } from '@angular/router';
import { Properties } from '../services/opendata';
import { signal } from '@angular/core';

@Component({
  selector: 'app-station',
  imports: [],
  templateUrl: './station.html',
  styleUrl: './station.css',
})
export class Station {
  stationInfo=signal<Properties>(new Object() as Properties);//horrela Properties interfazea betetzen duen objetu hutsarekin inizializatzen da

  constructor(private route:ActivatedRoute, private opendata:Opendata){}

  ngOnInit(){
    this.route.paramMap.subscribe((params)=>{
      this.opendata.station_info(params.get('id')??'').subscribe((data)=>{
        this.stationInfo.set(data.features[0].properties);//ez da proiekziorik behar hemen, array bada ere, elementu bakarrekoa delako
      })
    });
  }
}
