import { RESTCountry } from "../interfaces/rest-countries"
import { Country } from "../interfaces/country"

export class CountryMappers{
    static mapRestCountryToCountry (restCountry: RESTCountry) : Country{
        return{
            capital: restCountry.capital?.join(','),
            cca2: restCountry.cca2,
            flag: restCountry.flag,
            flagSvg: restCountry.flags.svg,
            name: restCountry.translations['spa'].common ?? 'No spanish name', //propiedad computada en la interfaz
            population: restCountry.population,
            languages: restCountry.languages,
            region: restCountry.region,
            subregion: restCountry.subregion,
        }
    } 

    static mapRestCountryArrayToCountryArray(restCountry : RESTCountry[]): Country[]{
        return restCountry.map( country => CountryMappers.mapRestCountryToCountry(country))
    }
}