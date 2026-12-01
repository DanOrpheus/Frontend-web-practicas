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
### 4. ¿A qué pieza de React corresponden las rutas hijas (`children`), el interceptor y el guardia?
> Las rutas hijas corresponden a las rutas anidadas de React Router con un layout que usa `<Outlet />`: como se vio en **app.routes.ts**, **Panel** es el layout y sus `children` son las páginas. El interceptor equivale a los interceptores de Axios (`api.interceptors.request.use`), aquí **conToken** y **alFallar** en **interceptores.ts**. El guardia equivale al componente de ruta protegida con `<Navigate>`, que en este proyecto es la función **soloAdmin**.

### 5. ¿Cuándo se ejecuta el guardia y por qué `salir()` tiene que navegar al login?
> El guardia `canActivate` se ejecuta únicamente cuando el router intenta entrar a una ruta, es decir, durante una navegación; no vigila la sesión de forma continua. Por eso `salir()` en **panel.ts** no solo borra la sesión, sino que también navega a `/login`: sin esa navegación no ocurriría ninguna entrada de ruta y la pantalla seguiría mostrando el panel aunque ya no hubiera sesión.

## Ejercicio 3:
### 6. ¿Cómo decide un mismo formulario, con dos rutas, si manda POST o PATCH?
> Las rutas `clases/nueva` y `clases/:id/editar` cargan el mismo **FormularioClase**, y con `withComponentInputBinding` el parámetro `:id` llega al input `id`. En `guardar()` la decisión es `id ? actualizar(...) : crear(...)`: en `/clases/nueva` el id es `undefined` y se envía POST; en la ruta de edición hay id y se envía PATCH.

### 7. ¿Por qué el estado del formulario no se puede observar con un `computed()`?
> Porque los formularios reactivos no son señales: `form.dirty`, `touched` o `valid` son propiedades comunes del objeto, y un `computed()` solo se recalcula cuando cambia una señal que lee. Un `computed(() => this.form.dirty)` quedaría con el primer valor guardado. Por eso `puedeSalir()` en **formulario-clase.ts** es un método que lee `form.dirty` en el momento en que la guarda lo consulta.

### 8. ¿Qué diferencia hay entre `canActivate` y `canDeactivate`, y qué casos no cubre la guarda de salida?
> `canActivate` se evalúa antes de entrar a una ruta (como **soloAdmin**); `canDeactivate` se evalúa antes de salir de ella y recibe la instancia del componente, lo que permite llamar a `puedeSalir()` en **sinCambiosPendientes**. La guarda solo interviene en navegaciones dentro de la aplicación, de modo que no cubre cerrar la pestaña, recargar la página ni escribir una dirección externa; para eso haría falta el evento `beforeunload` del navegador.