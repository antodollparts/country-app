import {Component, inject, resource, signal } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";
import { List } from "../../components/list/list";
import { Country } from '../../interfaces/country';
import { CountryService } from '../../services/country';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-by-country',
  imports: [SearchInput, List],
  templateUrl: './by-country.html',
  
})

export class ByCountry { 
  countryService= inject(CountryService);

  query = signal('');

  //observable
  countryResource = rxResource({
    params: this.query,
    stream: ({ params }) => {
      if (!params) return of([])
      return this.countryService.searchByCountry(params)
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
