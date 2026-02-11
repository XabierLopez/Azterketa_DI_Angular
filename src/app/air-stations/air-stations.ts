import { Component, signal } from '@angular/core';
import { Properties } from '../services/opendata';
import { Opendata } from '../services/opendata';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-air-stations',
  imports: [RouterLink],
  templateUrl: './air-stations.html',
  styleUrl: './air-stations.css',
})
export class AirStations {
  stations=signal<Properties[]>([]);

  constructor(private opendata:Opendata){}

  ngOnInit(){
    this.opendata.stations().subscribe((data)=>{
      this.stations.set(data.features.map(feat=>feat.properties));//proiekzioa feature arrayaren elementu bakoitzetik properties lortzeko
    });
  }
}
