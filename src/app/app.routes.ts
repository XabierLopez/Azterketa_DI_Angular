import { Routes } from '@angular/router';
import { AirStations } from './air-stations/air-stations';
import { Station } from './station/station';
import { Events } from './events/events';
import { Euskalmet } from './euskalmet/euskalmet';

export const routes: Routes = [
    {
        path:'air_stations/:id',
        component:Station,
        title:'Air station info'
    },
    {
        path:'air_stations',
        component:AirStations,
        title:'Air stations'
    },
    {
        path:'cultural_events',
        component:Events,
        title:'Events'
    },
    {
        path:'euskalmet',
        component:Euskalmet,
        title:'Euskalmet'
    },
    {
        path:'',
        redirectTo:'air_stations',
        pathMatch:'full'
    },
    {
        path:'**',
        redirectTo:'air_stations'
    }
];
