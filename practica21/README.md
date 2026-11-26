# Práctica 21 - El panel del gimnasio: rutas, la API y eliminar
Hecho por **Daniel Gutiérrez Flores - _00000132987_**

### Preguntas de la tarea

## Ejercicio 1
### 1. ¿Qué pieza de React Router corresponde a `router-outlet`, a `routerLink` y a `routerLinkActive`?
> `router-outlet` equivale a `<Outlet />`, `routerLink` a `<Link to="...">` y `routerLinkActive` a `<NavLink>`, que agrega por sí solo la clase de enlace activo. Como se vio en **app.html**, el `<router-outlet />` es el hueco donde cambia la página mientras la barra permanece fija, igual que un `<Outlet />` dentro de un layout.

### 2. ¿Por qué la ruta comodín (`**`) va al final y la ruta vacía necesita `pathMatch: 'full'`?
> El router de Angular recorre **app.routes.ts** de arriba hacia abajo y usa la primera ruta que coincide; como `**` coincide con cualquier dirección, si estuviera antes taparía a _/clases_, _/horarios_ y _/miembros_. La ruta vacía necesita `pathMatch: 'full'` porque, por defecto, `''` es prefijo de todas las URL y redirigiría cualquier dirección a _/clases_; con `'full'` solo actúa cuando la URL está realmente vacía, como al abrir _localhost:4200_.

## Ejercicio 2
### 3. ¿Dónde vive el valor de un campo en un formulario reactivo y en qué se diferencia del `useState` de React?
> El valor vive en el `FormControl` que se declara dentro del `FormGroup` de la clase **FormularioClase**, y se lee con `form.controls.nombre.value` o con `form.getRawValue()`. En React el valor es un estado que se actualiza con un `onChange` en cada input; aquí `formControlName` conecta el input con el control, y este guarda además si fue tocado, si es válido y cuáles son sus errores. Por eso el mensaje "solo si fue tocado" se resolvió con `f.nombre.touched`, sin crear estados adicionales.

### 4. ¿Qué regresa un validador propio cuando el valor es válido y cuando no, y cómo se relaciona con `hasError`?
> Regresa `null` cuando el valor es válido y un objeto de errores cuando no lo es; en **multiplo-de.ts** regresa `{ multiploDe: { n, valor } }`. La clave de ese objeto es el nombre que se consulta con `hasError('multiploDe')` en la plantilla: con `null` devuelve `false` y el mensaje no aparece. Con 47 minutos, `47 % 5` no es cero, así que el validador regresa el objeto y se muestra el mensaje de los bloques de 5.

## Ejercicio 3
### 5. ¿Qué cambió en el servicio del catálogo y por qué ningún componente se enteró?
> En **catalogo.ts** se sustituyeron las clases locales por un `httpResource` contra `GET /clases`, y un `computed` quita el sobre `{ data, meta }` para seguir exponiendo `visibles`, `minutosTotales`, `filtrar` y `seleccionar`. Los componentes solo leen esas señales y no saben de dónde salen los datos, así que no necesitaron cambios en su lógica; la única novedad fue que **lista-clases** muestra los nuevos estados `cargando` y `error`.

### 6. ¿Por qué no hizo falta iniciar sesión para leer el catálogo?
> Porque en el backend el controlador de clases marca `GET /clases` con `@Publico()`, por lo que el guard global de JWT lo deja pasar sin token. Solo `POST`, `PATCH` y `DELETE` exigen el rol _admin_; por eso, al enviar de verdad el formulario de nueva clase, ahí sí será necesario iniciar sesión.