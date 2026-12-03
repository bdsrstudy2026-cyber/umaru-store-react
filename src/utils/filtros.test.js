import { describe, it, expect } from 'vitest';
import { filtrarProductos } from './filtros.js';
import { productos } from '../data/productos.js';

describe('filtrarProductos', () => {
  it('sin filtros devuelve todos', () => {
    expect(filtrarProductos(productos)).toHaveLength(productos.length);
  });

  it('filtra por género e incluye unisex', () => {
    const mujer = filtrarProductos(productos, { genero: 'mujer' });
    expect(mujer.every((p) => p.genero === 'mujer' || p.genero === 'unisex')).toBe(true);
    expect(mujer.some((p) => p.genero === 'hombre')).toBe(false);
  });

  it('filtra por tipo', () => {
    const busos = filtrarProductos(productos, { tipo: 'buso' });
    expect(busos.length).toBeGreaterThan(0);
    expect(busos.every((p) => p.tipo === 'buso')).toBe(true);
  });

  it('busca sin importar tildes ni mayúsculas', () => {
    const r = filtrarProductos(productos, { busqueda: 'LEÑADORA' });
    expect(r.map((p) => p.id)).toContain('living-teen');
    const r2 = filtrarProductos(productos, { busqueda: 'lenadora' });
    expect(r2.map((p) => p.id)).toContain('living-teen');
  });

  it('ordena por precio', () => {
    const asc = filtrarProductos(productos, { orden: 'precio-asc' });
    for (let i = 1; i < asc.length; i += 1) {
      expect(asc[i].precio).toBeGreaterThanOrEqual(asc[i - 1].precio);
    }
  });

  it('pone los destacados primero por defecto', () => {
    const lista = filtrarProductos(productos);
    expect(lista[0].destacado).toBe(true);
  });
});
