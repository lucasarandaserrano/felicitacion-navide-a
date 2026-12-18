# Felicitación navideña con Astro y React

Web de felicitación navideña hecha con Astro y React para la actividad de DAW.

## Componentes

**Astro (.astro)**
- `Cabecera.astro`: título y mensaje de bienvenida.
- `Tarjeta.astro`: tarjeta de felicitación (recibe `de`, `para` y `mensaje` mediante props).
- `Deseos.astro`: deseos para el próximo año.
- `Pie.astro`: pie de página.
- `Layout.astro`: estructura HTML y estilos globales.

**React (.jsx)**
- `Nevada.jsx`: botón que activa y desactiva una nevada animada. Se carga con `client:load`.

## Ejecutar el proyecto

    npm install
    npm run dev

Abrir http://localhost:4321

## Autor
Lucas Aranda Serrano