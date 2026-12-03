import { normalizar } from './formato.js';

export const ORDENES = {
  relevancia: 'Destacados primero',
  'precio-asc': 'Precio: menor a mayor',
  'precio-desc': 'Precio: mayor a menor',
  nombre: 'Nombre (A-Z)',
};

// Filtra y ordena la lista de productos. Los productos "unisex" aparecen en mujer y hombre.
export function filtrarProductos(lista, { genero = '', tipo = '', busqueda = '', orden = 'relevancia' } = {}) {
  const texto = normalizar(busqueda.trim());

  const resultado = lista.filter((p) => {
    if (genero && p.genero !== genero && p.genero !== 'unisex') return false;
    if (tipo && p.tipo !== tipo) return false;
    if (texto && !normalizar(`${p.nombre} ${p.descripcion}`).includes(texto)) return false;
    return true;
  });

  const copia = [...resultado];
  switch (orden) {
    case 'precio-asc':
      return copia.sort((a, b) => a.precio - b.precio);
    case 'precio-desc':
      return copia.sort((a, b) => b.precio - a.precio);
    case 'nombre':
      return copia.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    default:
      return copia.sort((a, b) => Number(Boolean(b.destacado)) - Number(Boolean(a.destacado)));
  }
}
