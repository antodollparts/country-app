import { Component, signal } from '@angular/core';
import { List } from "../../components/list/list";
import { Country } from '../../interfaces/country';

@Component({
  selector: 'app-by-region',
  imports: [List],
  templateUrl: './by-region.html',
})
export class ByRegion { 
  countries = signal<Country[]>([])
}
