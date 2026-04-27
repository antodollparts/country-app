import { Component, inject, linkedSignal, signal } from '@angular/core';
import { List } from "../../components/list/list";
import { Region } from '../../interfaces/regions';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { CountryService } from '../../services/country';
import { ActivatedRoute, Router } from '@angular/router';

function validarQueryParam(queryParam: string): Region{
  queryParam= queryParam.toLowerCase();

  const validRegions: Record<string, Region> ={
    'africa': 'Africa',
    'americas': 'Americas',
    'asia': 'Asia',
    'europe': 'Europe',
    'oceania': 'Oceania',
    'antarctic': 'Antarctic'
  };

  return validRegions[queryParam] ?? 'Americas'
}

@Component({
  selector: 'app-by-region',
  imports: [List],
  templateUrl: './by-region.html',
})
export class ByRegion {

  countryService = inject(CountryService)

  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];

  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('region') ?? '' //muestra informacion de busqueda como se encuentra,

  query = linkedSignal(() => this.queryParam);

  selectedRegion = linkedSignal<Region>(()=> validarQueryParam(this.queryParam));

  countryResource = rxResource({
    params: () => ({ region: this.selectedRegion() }),
    stream: ({ params }) => {
      if (!params.region) return of([])

         this.router.navigate(['/country/by-region'], {
          queryParams: {
            region: params.region,
            
          }
        })

      return this.countryService.searchByRegion(params.region);
    },
  });
}