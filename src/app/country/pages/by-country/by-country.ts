import {Component, inject, linkedSignal, resource, signal } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";
import { List } from "../../components/list/list";
import { Country } from '../../interfaces/country';
import { CountryService } from '../../services/country';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-country',
  imports: [SearchInput, List],
  templateUrl: './by-country.html',
  
})

export class ByCountry { 
  countryService= inject(CountryService);

  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? ''; //muestra informacion de busqueda como se encuentra,

  query = linkedSignal(() => this.queryParam);

  //observable
 

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      console.log({ query: params.query })
      if (!params.query) return of([])

        //se añaden query parametros opcionales para cambiar la ruta
        this.router.navigate(['/country/by-country'], {
          queryParams: {
            query: params.query,
            
          }
        })
      return this.countryService.searchByCountry(params.query)
    }
  })

  /*countryResource = resource({
    params: () => ({ query: this.query() }),
    loader: async ({ params}) => {

      if (!params.query) return [];

      //promesa que espera el resultado del observable
      return await firstValueFrom(
       this.countryService.searchByCountry(params.query) 
      );
    },
  });*/
}
