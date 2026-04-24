import { Component, resource } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";
import { List } from '../../components/list/list';
import { CountryService } from '../../services/country';
import { inject } from '@angular/core';
import { signal } from '@angular/core';
import { of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop'

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInput, List],
  templateUrl: './by-capital-page.html',
})

export class ByCapitalPage {
  countryService = inject(CountryService);
  //recursos reactivos
  query = signal('');

  //observable
  countryResource = rxResource({
    params: this.query,
    stream: ({ params }) => {
      if (!params) return of([])
      return this.countryService.searchByCapital(params)
    }
  })

  /*countryResource = resource({
    params: () => ({ query: this.query() }),
    loader: async ({ params}) => {

      if (!params.query) return [];

      //promesa que espera el resultado del observable
      return await firstValueFrom(
       this.countryService.searchByCapital(params.query) 
      );
    },
  });*/

  /*{isLoading = signal(false)
  isError = signal<string | null>(null)
  countries = signal<Country[]>([])

  //peticion para la busqueda de paises por capital
  onSearch(query: string) {
    if (this.isLoading()) return;

    this.isLoading.set(true)
    this.isError.set(null)

    this.countryService.searchByCapital(query).subscribe({
      next: (countries) => {
        this.isLoading.set(false);
        this.countries.set(countries);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.countries.set([]);
        this.isError.set(err)
      }
    });
  }*/
}
