import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import {
  cartReducer,
  estadoInicial,
  detalleCarrito,
  cantidadTotal,
  totalPrecio,
} from './cartReducer.js';
import { obtenerProducto } from '../data/productos.js';

const CLAVE_STORAGE = 'umaru-carrito';
const CartContext = createContext(null);

// Lee el carrito guardado y descarta productos que ya no existen
function cargarInicial() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_STORAGE));
    if (guardado && Array.isArray(guardado.items)) {
      return { items: guardado.items.filter((i) => obtenerProducto(i.id)) };
    }
  } catch {
    // Si el almacenamiento falla se empieza con el carrito vacío
  }
  return estadoInicial;
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, cargarInicial);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(state));
    } catch {
      // Sin almacenamiento disponible: el carrito sigue funcionando en memoria
    }
  }, [state]);

  const valor = useMemo(() => {
    const lineas = detalleCarrito(state.items);
    return {
      lineas,
      cantidad: cantidadTotal(state.items),
      total: totalPrecio(lineas),
      abierto,
      abrir: () => setAbierto(true),
      cerrar: () => setAbierto(false),
      agregar: (id, talla, cantidad = 1) => dispatch({ type: 'agregar', id, talla, cantidad }),
      cambiarCantidad: (clave, cantidad) => dispatch({ type: 'cantidad', clave, cantidad }),
      quitar: (clave) => dispatch({ type: 'quitar', clave }),
      vaciar: () => dispatch({ type: 'vaciar' }),
    };
  }, [state, abierto]);

  return <CartContext.Provider value={valor}>{children}</CartContext.Provider>;
}

export function useCarrito() {
  const contexto = useContext(CartContext);
  if (!contexto) throw new Error('useCarrito debe usarse dentro de CartProvider');
  return contexto;
}
