import { TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';
import { FiltroCategoria } from '../../componentes/filtro-categoria/filtro-categoria';
import { TarjetaClase } from '../../componentes/tarjeta-clase/tarjeta-clase';
import { API_URL } from '../../config';
import { Catalogo } from '../../servicios/catalogo';

@Component({
  selector: 'app-lista-clases',
  imports: [TarjetaClase, FiltroCategoria, TitleCasePipe, RouterLink, ReactiveFormsModule],
  templateUrl: './lista-clases.html',
  styleUrl: './lista-clases.css',
})
export class ListaClases {
  protected readonly catalogo = inject(Catalogo);
  protected readonly apiUrl = API_URL;

  /** La caja arranca con el texto que ya había (por si se vuelve de otra página). */
  protected readonly busqueda = new FormControl(this.catalogo.texto(), { nonNullable: true });

  constructor() {
    this.busqueda.valueChanges
      .pipe(
        debounceTime(300),          // espera a que se deje de teclear 300 ms
        map((t) => t.trim()),
        distinctUntilChanged(),     // no repite la misma búsqueda
        takeUntilDestroyed(),       // se da de baja al salir de la página
      )
      .subscribe((texto) => this.catalogo.buscar(texto));
  }
}