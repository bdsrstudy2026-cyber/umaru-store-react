# Umaru Store (React)

Tienda de ropa aesthetic hecha con React + Vite.

## Cómo correrla
```
npm install
npm run dev      # desarrollo en http://localhost:5173
npm test         # pruebas del carrito y los filtros
npm run build    # genera la carpeta dist para publicar
```

## Qué cambiar con tus datos reales
- `src/data/tienda.js`: número de WhatsApp (el actual es de ejemplo) y enlaces de redes.
- `src/data/productos.js`: productos, precios (de ejemplo), tallas y géneros.
- `src/data/closet.js`: piezas de la colección anterior.
- Las imágenes están en `src/assets/img`.

## Estructura
- `src/pages`: Inicio, Catálogo, Closet, Armá tu outfit, Contacto y 404.
- `src/components`: Header, Footer, carrito, modal, tarjetas de producto, carrusel.
- `src/context`: carrito (con reducer y guardado en localStorage).
- `src/utils`: filtros, formato de precios y mensajes de WhatsApp.
- `src/styles`: CSS normal, sin variables ni preprocesadores.
