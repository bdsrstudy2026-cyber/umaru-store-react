import { describe, it, expect } from 'vitest';
import {
  cartReducer,
  estadoInicial,
  detalleCarrito,
  cantidadTotal,
  totalPrecio,
  MAX_POR_LINEA,
} from './cartReducer.js';

describe('cartReducer', () => {
  it('agrega un producto nuevo', () => {
    const s = cartReducer(estadoInicial, { type: 'agregar', id: 'buso-malibu', talla: 'M' });
    expect(s.items).toHaveLength(1);
    expect(s.items[0].cantidad).toBe(1);
  });

  it('suma la cantidad si el producto y la talla son iguales', () => {
    let s = cartReducer(estadoInicial, { type: 'agregar', id: 'buso-malibu', talla: 'M' });
    s = cartReducer(s, { type: 'agregar', id: 'buso-malibu', talla: 'M', cantidad: 2 });
    expect(s.items).toHaveLength(1);
    expect(s.items[0].cantidad).toBe(3);
  });

  it('separa líneas por talla', () => {
    let s = cartReducer(estadoInicial, { type: 'agregar', id: 'buso-malibu', talla: 'M' });
    s = cartReducer(s, { type: 'agregar', id: 'buso-malibu', talla: 'L' });
    expect(s.items).toHaveLength(2);
  });

  it('respeta el máximo por línea', () => {
    let s = cartReducer(estadoInicial, { type: 'agregar', id: 'buso-malibu', talla: 'M', cantidad: 8 });
    s = cartReducer(s, { type: 'agregar', id: 'buso-malibu', talla: 'M', cantidad: 8 });
    expect(s.items[0].cantidad).toBe(MAX_POR_LINEA);
  });

  it('elimina la línea si la cantidad llega a 0', () => {
    let s = cartReducer(estadoInicial, { type: 'agregar', id: 'buso-malibu', talla: 'M' });
    s = cartReducer(s, { type: 'cantidad', clave: s.items[0].clave, cantidad: 0 });
    expect(s.items).toHaveLength(0);
  });

  it('calcula cantidad total y precio total', () => {
    let s = cartReducer(estadoInicial, { type: 'agregar', id: 'buso-malibu', talla: 'M', cantidad: 2 });
    s = cartReducer(s, { type: 'agregar', id: 'jogger-anime-negro', talla: 'L' });
    const lineas = detalleCarrito(s.items);
    expect(cantidadTotal(s.items)).toBe(3);
    expect(totalPrecio(lineas)).toBe(119900 * 2 + 89900);
  });

  it('ignora productos que no existen', () => {
    const lineas = detalleCarrito([{ clave: 'x', id: 'no-existe', talla: 'M', cantidad: 1 }]);
    expect(lineas).toHaveLength(0);
  });

  it('vacía el carrito', () => {
    let s = cartReducer(estadoInicial, { type: 'agregar', id: 'buso-malibu', talla: 'M' });
    s = cartReducer(s, { type: 'vaciar' });
    expect(s.items).toHaveLength(0);
  });
});
