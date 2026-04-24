import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries';
import type { Country } from '../interfaces/country';
import { map, Observable, catchError, throwError, delay } from 'rxjs';
import { CountryMappers } from '../mappers/country.mappers';

const API_URL = 'https://restcountries.com/v3.1'

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient);

  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLowerCase();
    return this.http
      .get<RESTCountry[]>(`${API_URL}/capital/${query}`)
      .pipe(
        map(CountryMappers.mapRestCountryArrayToCountryArray),
        //manejo de excepciones
        catchError(error => {
          console.log('Error fetching', error);

          return throwError(() => new Error(`No se pudo obtener países con ese query ${query}`)
          );
        })
      )
  }

  searchByCountry(query: string): Observable<Country[]> {
    query = query.toLowerCase();
    return this.http
      .get<RESTCountry[]>(`${API_URL}/name/${query}`)
      .pipe(
        map(CountryMappers.mapRestCountryArrayToCountryArray),
        delay(2000),
        //manejo de excepciones
        catchError(error => {
          console.log('Error fetching', error);

          return throwError(() => new Error(`No se pudo obtener países con ese query ${query}`)
          );
        })
      )
  }

  searchCountryByAlphaCode(code: string): Observable<Country[]> {
   
    return this.http.get<RESTCountry[]>(`${API_URL}/alpha/${code}`)
      .pipe(
        map(CountryMappers.mapRestCountryArrayToCountryArray),
        map(countries => countries.length > 0 ? [countries[0]] : []),

        //manejo de excepciones
        catchError(error => {
          console.log('Error fetching', error);

          return throwError(() => new Error(`No se pudo encontrar un país con ese código ${code} `)
          );
        })
      )
  }

}