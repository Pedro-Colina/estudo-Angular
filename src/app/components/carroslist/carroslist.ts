import { Component } from '@angular/core';
import { Carro } from '../../models/carro';

@Component({
  selector: 'app-carroslist',
  imports: [],
  templateUrl: './carroslist.html',
  styleUrl: './carroslist.scss',
})
export class CarroslistComponent {
  lista: Carro[] = [];

  constructor() {
    this.lista = [
      { id: 1, modelo: 'Gol', marca: 'Volkswagen', ano: 2020 },
      { id: 2, modelo: 'Onix', marca: 'Chevrolet', ano: 2021 },
      { id: 3, modelo: 'Fiesta', marca: 'Ford', ano: 2019 },
    ];
  }
}
