## Requerimientos

- node.js

## Como ejecutar en caso de usarse en local

En la consola, una vez posicionado en el directorio donde se encuentra el proyecto, se ejecuta el siguiente comando:

```powershell
powershell -ExecutionPolicy Bypass -Command "npx http-server"
```
Esto nos ejecutra un servidor web estatico para poder probar la funcionalidad de la descarga del sitio. 

**IMPORTANTE**: no se abrira el navegador por lo que se tendra que elegir una de las dos opciones que se muestran para entrar en el servidor local, elija la segunda que tendra la siguiente estructura:

- http://127.0.0.1:8080

Pues la primera no funciona para probar la pwa.

## Esta es una notra personal

Es una buena practica, dividir en 2 ramas el desarrollo de una pwa. La rama main con el codigo sin la inplementacion pwa y la segunda rama con la implementacion.