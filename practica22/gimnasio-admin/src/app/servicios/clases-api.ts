import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { map } from 'rxjs';
import { API_URL } from '../config';
import type { Clase, ClaseNueva, Sobre } from '../modelos/clase';

@Service()
export class ClasesApi {
  private readonly http = inject(HttpClient);

  crear(datos: ClaseNueva) {
    return this.http.post<Sobre<Clase>>(`${API_URL}/clases`, datos).pipe(map((r) => r.data));
  }
}