import { obtenerProducto } from '../data/productos.js';

export const MAX_POR_LINEA = 10;

export const estadoInicial = { items: [] };

const claveDe = (id, talla) => `${id}__${talla}`;

// Reducer puro del carrito: cada ítem es { clave, id, talla, cantidad }
export function cartReducer(state, accion) {
  switch (accion.type) {
    case 'agregar': {
      const { id, talla, cantidad = 1 } = accion;
      const clave = claveDe(id, talla);
      const existe = state.items.find((i) => i.clave === clave);
      if (existe) {
        return {
          items: state.items.map((i) =>
            i.clave === clave
              ? { ...i, cantidad: Math.min(MAX_POR_LINEA, i.cantidad + cantidad) }
              : i,
          ),
        };
      }
      return {
        items: [...state.items, { clave, id, talla, cantidad: Math.min(MAX_POR_LINEA, cantidad) }],
      };
    }
    case 'cantidad': {
      const nueva = Math.min(MAX_POR_LINEA, accion.cantidad);
      if (nueva <= 0) {
        return { items: state.items.filter((i) => i.clave !== accion.clave) };
      }
      return {
        items: state.items.map((i) => (i.clave === accion.clave ? { ...i, cantidad: nueva } : i)),
      };
    }
    case 'quitar':
      return { items: state.items.filter((i) => i.clave !== accion.clave) };
    case 'vaciar':
      return estadoInicial;
    case 'cargar':
      return accion.estado;
    default:
      return state;
  }
}

// Convierte los ítems en líneas con el producto y el subtotal (usa siempre el precio actual)
export function detalleCarrito(items) {
  return items
    .map((i) => {
      const producto = obtenerProducto(i.id);
      if (!producto) return null;
      return { ...i, producto, subtotal: producto.precio * i.cantidad };
    })
    .filter(Boolean);
}

export const cantidadTotal = (items) => items.reduce((suma, i) => suma + i.cantidad, 0);

export const totalPrecio = (lineas) => lineas.reduce((suma, l) => suma + l.subtotal, 0);
