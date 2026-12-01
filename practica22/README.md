# Práctica 22 - El panel del gimnasio: crear y editar clases
Hecho por **Daniel Gutiérrez Flores - _00000132987_**

### Preguntas de la tarea

## Ejercicio 1:
### 1. Si el formulario ya valida, ¿por qué también valida el servidor?
> La validación del formulario corre en el navegador, que es territorio del usuario: se puede saltar desde las herramientas de desarrollador, con otro cliente HTTP o, como se comprobó al comentar los _Validators_ de **formulario-clase.ts**, simplemente enviando datos que el formulario habría rechazado. El servidor es la última línea y la única que no se puede omitir; la del formulario solo da respuesta inmediata al usuario. Con el nombre vacío y 7 minutos, el servidor respondió 400 con un mensaje por regla, que el formulario mostró con `mensajesDelCuerpo`.

### 2. ¿Por qué `httpResource` para leer y `HttpClient` para crear, editar y eliminar?
> `httpResource` es declarativo: se ejecuta solo, expone `value`, `isLoading` y `error` como señales y vuelve a pedir cuando cambian las señales de las que depende, lo cual encaja con leer el catálogo en **catalogo.ts**. Crear, editar y eliminar son acciones que ocurren una sola vez, al hacer clic, y llevan un cuerpo; eso corresponde a `HttpClient` dentro de **ClasesApi**, llamado desde `guardar()`. Después de escribir, se llama a `recargar()` para que el recurso vuelva a leer el catálogo.

### 3. ¿Qué pasa si se olvida el `subscribe()`?
> Los observables de `HttpClient` son perezosos: la petición no se envía hasta que alguien se suscribe. Si en `guardar()` se escribiera `this.api.crear(datos)` sin `.subscribe(...)`, al pulsar Guardar no aparecería ningún POST en la pestaña Red, no se guardaría nada y tampoco habría error.

## Ejercicio 2:
### 4. ¿?
> 

### 5. ¿?
> 

## Ejercicio 3:
### 6. ¿?
> 

### 7. ¿?
> 

### 8. ¿?
> 