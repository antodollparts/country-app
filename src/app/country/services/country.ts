import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries';
import type { Country } from '../interfaces/country';
import { map, Observable, catchError, throwError, delay, of, tap } from 'rxjs';
import { CountryMappers } from '../mappers/country.mappers';
import { Region } from '../interfaces/regions';

const API_URL = 'https://restcountries.com/v3.1'

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient);
  private queryCacheCapital = new Map<string, Country[]>();
  private queryCacheCountry = new Map<string, Country[]>();
  private queryCacheRegion = new Map<Region, Country[]>();

  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    if (this.queryCacheCapital.has(query)){
      return of (this.queryCacheCapital.get(query) ?? []);
    }

    //convierte el observable en arreglo vacio, llega al servidor
    console.log('Llegando al servidor')
    return this.http
      .get<RESTCountry[]>(`${API_URL}/capital/${query}`)
      .pipe(
        map(CountryMappers.mapRestCountryArrayToCountryArray),
        tap(countries => this.queryCacheCapital.set(query, countries)),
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

     if (this.queryCacheCountry.has(query)){
      return of (this.queryCacheCountry.get(query) ?? []);
    }

    console.log('Llegando al servidor')
    return this.http
      .get<RESTCountry[]>(`${API_URL}/name/${query}`)
      .pipe(
        map(CountryMappers.mapRestCountryArrayToCountryArray),
        tap(countries => this.queryCacheCountry.set(query, countries)),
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

  searchByRegion(region: Region) {

     if (this.queryCacheRegion.has(region)){
      return of (this.queryCacheRegion.get(region) ?? []);
    }

    console.log('Llegando al servidor')
    return this.http
      .get<RESTCountry[]>(`${API_URL}/region/${region}`)
      .pipe(
        map(CountryMappers.mapRestCountryArrayToCountryArray),
        tap(countries => this.queryCacheRegion.set(region, countries)),
        //manejo de excepciones
        catchError(error => {
          console.log('Error fetching', error);

          return throwError(() => new Error(`No se pudo obtener países con ese query ${region}`)
          );
        })
      )
  }

}