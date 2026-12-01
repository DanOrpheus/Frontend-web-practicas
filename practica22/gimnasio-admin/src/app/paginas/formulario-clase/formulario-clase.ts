import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { API_URL } from '../../config';
import { CATEGORIAS, type Categoria } from '../../modelos/clase';
import { Catalogo } from '../../servicios/catalogo';
import { ClasesApi } from '../../servicios/clases-api';
import { mensajeDeApi, mensajesDelCuerpo } from '../../servicios/errores';
import { multiploDe } from '../../validadores/multiplo-de';

const IMAGENES = Array.from({ length: 8 }, (_, i) => `/img/clase-0${i + 1}.jpg`);

@Component({
  selector: 'app-formulario-clase',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './formulario-clase.html',
  styleUrl: './formulario-clase.css',
})
export class FormularioClase implements OnInit {
  private readonly api = inject(ClasesApi);
  private readonly catalogo = inject(Catalogo);
  private readonly router = inject(Router);

  protected readonly categorias = CATEGORIAS;
  protected readonly imagenes = IMAGENES;
  protected readonly apiUrl = API_URL;

  /** El :id de la URL (withComponentInputBinding). undefined en /clases/nueva. */
  readonly id = input<string>();

  protected readonly guardando = signal(false);
  protected readonly erroresServidor = signal<string[]>([]);

  protected readonly form = inject(FormBuilder).nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(80)]],
    categoria: ['fuerza' as Categoria, Validators.required],
    descripcion: ['', [Validators.required, Validators.maxLength(255)]],
    duracionMin: [45, [Validators.required, Validators.min(10), multiploDe(5)]],
    imagen: [IMAGENES[0], Validators.required],
  });

  /** Se pone en true al guardar o eliminar, para que la guarda deje salir. */
  private guardado = false;

  protected get f() {
    return this.form.controls;
  }

  /** La consulta la hace la guarda canDeactivate (un método, no un computed). */
  puedeSalir(): boolean {
    return this.guardado || !this.form.dirty;
  }

  ngOnInit(): void {
    const id = this.id();
    if (!id) return; // /clases/nueva: no hay nada que cargar

    this.api.obtener(Number(id)).subscribe({
      next: (clase) => this.form.patchValue(clase),
      error: (e) => this.erroresServidor.set([mensajeDeApi(e)]),
    });
  }

  protected guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando.set(true);
    this.erroresServidor.set([]);

    const datos = this.form.getRawValue();
    const id = this.id();

    // La misma función: con id manda PATCH, sin id manda POST.
    const peticion = id ? this.api.actualizar(Number(id), datos) : this.api.crear(datos);

    peticion.subscribe({
      next: () => {
        this.guardado = true;
        this.catalogo.recargar();
        this.router.navigate(['/clases']);
      },
      error: (e: HttpErrorResponse) => {
        const mensajes = e.status === 400 ? mensajesDelCuerpo(e.error) : [];
        this.erroresServidor.set(mensajes.length ? mensajes : [mensajeDeApi(e)]);
        this.guardando.set(false);
      },
    });
  }

  protected eliminar(): void {
    const id = Number(this.id());
    if (!confirm(`¿Eliminar «${this.f.nombre.value}»? Se borran también sus horarios.`)) return;

    this.guardando.set(true);
    this.api.eliminar(id).subscribe({
      next: () => {
        this.guardado = true;
        this.catalogo.recargar();
        this.router.navigate(['/clases']);
      },
      error: (e) => {
        this.erroresServidor.set([mensajeDeApi(e)]);
        this.guardando.set(false);
      },
    });
  }
}