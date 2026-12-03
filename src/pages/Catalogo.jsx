import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import { productos, TIPOS, GENEROS } from '../data/productos.js';
import { filtrarProductos, ORDENES } from '../utils/filtros.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function Catalogo() {
  usePageTitle('Catálogo');
  const [params, setParams] = useSearchParams();

  // Los filtros viven en la URL: se pueden compartir y funcionan con el botón "atrás"
  const genero = params.get('genero') || '';
  const tipo = params.get('tipo') || '';
  const busqueda = params.get('q') || '';
  const orden = params.get('orden') || 'relevancia';

  function cambiar(clave, valor) {
    const nuevos = new URLSearchParams(params);
    if (valor) nuevos.set(clave, valor);
    else nuevos.delete(clave);
    setParams(nuevos, { replace: true });
  }

  const lista = useMemo(
    () => filtrarProductos(productos, { genero, tipo, busqueda, orden }),
    [genero, tipo, busqueda, orden],
  );

  const hayFiltros = Boolean(genero || tipo || busqueda);

  return (
    <div className="contenedor pagina">
      <header className="pagina__cabecera">
        <h1 className="titulo">Catálogo</h1>
        <p>Desde busos y camisas oversize hasta outfits completos y zapatillas.</p>
      </header>

      <div className="filtros">
        <div className="filtros__buscador">
          <label htmlFor="busqueda" className="oculto-visual">
            Buscar productos
          </label>
          <Icon nombre="buscar" tamano={18} />
          <input
            id="busqueda"
            type="search"
            placeholder="Buscar: buso, jean, zapatillas..."
            value={busqueda}
            onChange={(e) => cambiar('q', e.target.value)}
          />
        </div>

        <div className="filtros__orden">
          <label htmlFor="orden">Ordenar por</label>
          <select id="orden" value={orden} onChange={(e) => cambiar('orden', e.target.value === 'relevancia' ? '' : e.target.value)}>
            {Object.entries(ORDENES).map(([valor, texto]) => (
              <option key={valor} value={valor}>
                {texto}
              </option>
            ))}
          </select>
        </div>

        <div className="filtros__grupo" role="group" aria-label="Filtrar por género">
          <button type="button" className={!genero ? 'chip chip--activo' : 'chip'} aria-pressed={!genero} onClick={() => cambiar('genero', '')}>
            Todos
          </button>
          {Object.entries(GENEROS).map(([clave, texto]) => (
            <button
              key={clave}
              type="button"
              className={genero === clave ? 'chip chip--activo' : 'chip'}
              aria-pressed={genero === clave}
              onClick={() => cambiar('genero', clave)}
            >
              {texto}
            </button>
          ))}
        </div>

        <div className="filtros__grupo" role="group" aria-label="Filtrar por tipo de prenda">
          <button type="button" className={!tipo ? 'chip chip--activo' : 'chip'} aria-pressed={!tipo} onClick={() => cambiar('tipo', '')}>
            Todas las prendas
          </button>
          {Object.entries(TIPOS).map(([clave, texto]) => (
            <button
              key={clave}
              type="button"
              className={tipo === clave ? 'chip chip--activo' : 'chip'}
              aria-pressed={tipo === clave}
              onClick={() => cambiar('tipo', clave)}
            >
              {texto}
            </button>
          ))}
        </div>
      </div>

      <div className="resultados">
        <p role="status">
          {lista.length} {lista.length === 1 ? 'producto' : 'productos'}
        </p>
        {hayFiltros && (
          <button type="button" className="btn-texto" onClick={() => setParams({}, { replace: true })}>
            Quitar filtros
          </button>
        )}
      </div>

      {lista.length > 0 ? (
        <ProductGrid lista={lista} />
      ) : (
        <div className="vacio">
          <p>No encontramos productos con esos filtros.</p>
          <button type="button" className="btn btn--principal" onClick={() => setParams({}, { replace: true })}>
            Ver todo el catálogo
          </button>
        </div>
      )}
    </div>
  );
}
