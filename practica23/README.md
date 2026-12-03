# Práctica 23 - El panel del gimnasio: el buscador con RxJS
Hecho por **Daniel Gutiérrez Flores - _00000132987_**

### Preguntas de la tarea

## Ejercicio 1:
### 1. ¿Qué diferencia hay entre un signal y un Observable?
> Un `signal` guarda siempre un valor actual que puede leerse de forma síncrona (`resultado()`) y avisa a la plantilla y a los `computed` cuando cambia; un Observable es un flujo de valores en el tiempo, no tiene un valor actual por sí mismo y es perezoso: no hace nada hasta que alguien se suscribe. En **catalogo.ts** las búsquedas viven como Observable porque necesitan operadores como `switchMap` y `catchError`, y `toSignal` convierte el resultado en un signal para que **lista-clases.html** lo lea con `catalogo.cargando()` sin suscribirse a mano; además, `toSignal` se da de baja solo cuando el servicio se destruye.

### 2. ¿?
> 

### 3. ¿?
> 

### 4. ¿?
> 

### 5. ¿?
> 
